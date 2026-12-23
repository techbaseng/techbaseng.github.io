"""Loads the company-site content (JSON, Markdown, photos) and prepares it for templates.

Everything here is plain data work: no HTML pages are written in this file.
"""
from __future__ import annotations

import json
import math
import re
from datetime import date
from pathlib import Path

import markdown
from bs4 import BeautifulSoup
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
PHOTO_WIDTHS = (480, 960, 1600)
PHOTO_EXT = {".jpg", ".jpeg", ".png"}


def read_json(path: Path):
    return json.loads(path.read_text(encoding="utf8"))


def slugify(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def date_label(iso: str) -> str:
    d = date.fromisoformat(iso)
    return f"{d.day} {d.strftime('%B %Y')}"


def shorten(text: str, limit: int = 150) -> str:
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) <= limit:
        return text
    cut = text[:limit].rsplit(" ", 1)[0].rstrip(",;: ")
    return cut + "…"


# --------------------------------------------------------------------------- #
# Photos: content/photos/* -> dist/assets/img/photos/<name>-<width>.webp
# --------------------------------------------------------------------------- #
def build_photos(dist: Path, warn) -> dict:
    """Creates responsive WebP copies of every photo and returns the manifest used by templates."""
    src_dir = CONTENT / "photos"
    out_dir = dist / "assets" / "img" / "photos"
    out_dir.mkdir(parents=True, exist_ok=True)
    meta_path = src_dir / "photos.json"
    alts = read_json(meta_path) if meta_path.exists() else {}
    manifest = {}
    for src in sorted(src_dir.iterdir()):
        if src.suffix.lower() not in PHOTO_EXT:
            continue
        name = src.stem
        with Image.open(src) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            full_w, full_h = im.size
            widths = [w for w in PHOTO_WIDTHS if w < full_w] + [min(full_w, PHOTO_WIDTHS[-1])]
            widths = sorted(set(widths))
            for w in widths:
                target = out_dir / f"{name}-{w}.webp"
                if target.exists() and target.stat().st_mtime >= src.stat().st_mtime:
                    continue
                h = round(full_h * w / full_w)
                im.resize((w, h), Image.LANCZOS).save(target, "WEBP", quality=78, method=4)
            top = widths[-1]
            avg = im.resize((1, 1), Image.BOX).getpixel((0, 0))
            alt = alts.get(name, {}).get("alt")
            if not alt:
                warn(f"photo {name}: no alt text in content/photos/photos.json")
            manifest[name] = {
                "widths": widths,
                "default": 960 if 960 in widths else widths[-1],
                "w": top,
                "h": round(full_h * top / full_w),
                "ph": "#%02x%02x%02x" % avg,
                "alt": alt or name.replace("-", " "),
            }
    return manifest


def make_og_from_photo(photo_name: str, out: Path) -> None:
    """1200x630 social preview cropped from a photo."""
    src = next((p for p in (CONTENT / "photos").iterdir() if p.stem == photo_name), None)
    if not src:
        return
    out.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as im:
        im = ImageOps.fit(ImageOps.exif_transpose(im).convert("RGB"), (1200, 630), Image.LANCZOS, centering=(0.5, 0.4))
        im.save(out, "JPEG", quality=82, optimize=True)


def make_og_from_file(src: Path, out: Path) -> None:
    """1200x630 social preview cropped from any image file."""
    out.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as im:
        im = ImageOps.fit(ImageOps.exif_transpose(im).convert("RGB"), (1200, 630), Image.LANCZOS, centering=(0.5, 0.4))
        im.save(out, "JPEG", quality=82, optimize=True)


def logo_sizes() -> dict:
    sizes = {}
    for f in (ROOT / "assets" / "img" / "partners").glob("*.webp"):
        with Image.open(f) as im:
            sizes[f.stem] = im.size
    return sizes


# --------------------------------------------------------------------------- #
# Markdown articles (blog + portfolio)
# --------------------------------------------------------------------------- #
def parse_front_matter(text: str) -> tuple[dict, str]:
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", text, re.DOTALL)
    if not m:
        raise ValueError("missing front matter")
    meta = {}
    for line in m.group(1).splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            v = v.strip()
            if len(v) >= 2 and v[0] == v[-1] and v[0] in "\"'":
                v = v[1:-1]
            meta[k.strip()] = v
    return meta, m.group(2).strip()


ALLOWED_TAGS = {"p", "h2", "h3", "h4", "ul", "ol", "li", "a", "strong", "em", "code", "pre", "blockquote", "hr", "br", "img"}
SAFE_HREF = re.compile(r"^(?:https?://|mailto:|tel:|/|\.{1,2}/|#|[a-z0-9_-]+/)", re.I)


def sanitize(soup: BeautifulSoup) -> None:
    """Posts typed in the admin area are reduced to a short list of harmless tags (no scripts, forms, frames or event handlers)."""
    for t in soup.find_all(True):
        if t.name in ("script", "style", "iframe", "object", "embed", "form", "svg"):
            t.decompose()
    for t in soup.find_all(True):
        if t.name not in ALLOWED_TAGS:
            t.unwrap()
            continue
        keep = {"a": ("href",), "img": ("src", "alt")}.get(t.name, ())
        t.attrs = {k: v for k, v in t.attrs.items() if k in keep}
        if t.name == "a" and not SAFE_HREF.match(t.get("href", "")):
            t["href"] = "#"


def render_markdown(body: str, photos: dict, root_hint: str = "{{ROOT}}", images: dict | None = None, untrusted: bool = False) -> str:
    """Markdown -> HTML. ![alt](photo:name) becomes a responsive, click-to-enlarge figure; ![alt](img:id) is a picture
    uploaded in the admin area (see cloudposts.py). {{ROOT}} is replaced per page by the caller."""
    html = markdown.markdown(body, extensions=["sane_lists"])
    soup = BeautifulSoup(html, "html.parser")
    if untrusted:
        sanitize(soup)
    for h in soup.find_all("h1"):
        h.name = "h2"
    for a in soup.find_all("a", href=True):
        if a["href"].startswith("http"):
            a["rel"] = "noopener noreferrer"
            a["target"] = "_blank"
    for img in soup.find_all("img"):
        src = img.get("src", "")
        if src.startswith("img:"):
            pic = (images or {}).get(src[4:])
            target = img.parent if img.parent.name == "p" and len(img.parent.contents) == 1 else img
            if not pic:
                target.decompose()
                continue
            alt = img.get("alt") or pic["alt"]
            fig = BeautifulSoup('<figure class="body-fig"><a data-lightbox><img loading="lazy" decoding="async"></a></figure>', "html.parser")
            fig.a["href"] = f"{root_hint}{pic['file']}"; fig.a["data-caption"] = alt
            fig.img.attrs.update(src=f"{root_hint}{pic['file']}", width=str(pic["w"]), height=str(pic["h"]), alt=alt, style=f"--ph:{pic['ph']}")
            target.replace_with(fig)
            continue
        if not src.startswith("photo:"):
            continue
        name = src[6:]
        if name not in photos:
            raise ValueError(f"unknown photo '{name}' in an article")
        p = photos[name]
        alt = img.get("alt") or p["alt"]
        srcset = ", ".join(f"{root_hint}assets/img/photos/{name}-{w}.webp {w}w" for w in p["widths"])
        fig = BeautifulSoup(
            f'<figure class="body-fig"><a href="{root_hint}assets/img/photos/{name}-{p["widths"][-1]}.webp" data-lightbox data-caption="{alt}">'
            f'<img src="{root_hint}assets/img/photos/{name}-{p["default"]}.webp" srcset="{srcset}" sizes="(min-width: 900px) 760px, 94vw" '
            f'width="{p["w"]}" height="{p["h"]}" alt="{alt}" loading="lazy" decoding="async" style="--ph:{p["ph"]}"></a></figure>',
            "html.parser",
        )
        target = img.parent if img.parent.name == "p" and len(img.parent.contents) == 1 else img
        target.replace_with(fig)
    return str(soup)


# Designed cover for posts without a photo: a theme and icon picked from the post's topic.
_ART_RULES = [
    ("security", "shield", "Security", r"cyber|log4shell|safer internet|outage|end of support|security"),
    ("ai", "brain", "AI", r"\bai\b|chatgpt|gpt|gemini|openai|deepseek|llama|prompt|sora|bard|agent|vibe|dall-e|intelligence|nobel"),
    ("robotics", "logo-robot", "Robotics", r"robot|raspberry"),
    ("coding", "code", "Coding", r"cod(e|ing)|python|scratch|html|website|roadmap|programm"),
    ("learning", "cap", "Learning", r"school|learn|teacher|lesson|academy|parent|stem|girl|women|course|classroom"),
    ("milestone", "trophy", "Milestone", r"milestone|rise conference|spelling|sponsor"),
]


def cover_art(title: str, slug: str) -> dict:
    text = f"{title} {slug}".lower()
    for theme, icon, label, pattern in _ART_RULES:
        if re.search(pattern, text):
            return {"theme": theme, "icon": icon, "label": label}
    return {"theme": "tech", "icon": "bulb", "label": "Technology"}


_COVER_COLOURS = {  # theme -> (dark, light) gradient ends
    "ai": ((24, 20, 92), (122, 92, 255)),
    "coding": ((10, 38, 96), (35, 71, 230)),
    "robotics": ((8, 70, 78), (20, 178, 160)),
    "security": ((18, 24, 48), (70, 92, 160)),
    "learning": ((20, 80, 56), (60, 180, 110)),
    "milestone": ((110, 40, 20), (240, 140, 50)),
    "tech": ((16, 40, 84), (50, 120, 220)),
}


def make_cover(slug: str, theme: str, out: Path) -> None:
    """An abstract cover image that is different for every post (shapes and colours come from the slug) and is always served from this site."""
    import random
    from PIL import Image, ImageDraw, ImageFilter

    rnd = random.Random(slug)
    dark, light = _COVER_COLOURS.get(theme, _COVER_COLOURS["tech"])
    w, h = 1200, 675
    shift = rnd.randint(-18, 18)
    dark = tuple(max(0, min(255, c + shift)) for c in dark)
    base = Image.new("RGB", (w, h), dark)
    px = base.load()
    for y in range(h):
        for x in range(0, w):
            t = (x / w * 0.7 + y / h * 0.3)
            px[x, y] = tuple(int(dark[k] + (light[k] - dark[k]) * t) for k in range(3))
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    kind = rnd.choice(["orbs", "grid", "rings", "bars"])
    if kind == "orbs":
        for _ in range(rnd.randint(5, 8)):
            r = rnd.randint(70, 260); cx = rnd.randint(-50, w + 50); cy = rnd.randint(-50, h + 50)
            d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(255, 255, 255, rnd.randint(14, 48)))
    elif kind == "grid":
        gap = rnd.choice([48, 60, 72]); ox, oy = rnd.randint(0, gap), rnd.randint(0, gap)
        for gx in range(ox - gap, w + gap, gap):
            for gy in range(oy - gap, h + gap, gap):
                rr = 3 if rnd.random() > .15 else 7
                d.ellipse((gx - rr, gy - rr, gx + rr, gy + rr), fill=(255, 255, 255, 90 if rr == 3 else 170))
        cx, cy, r = rnd.randint(200, 1000), rnd.randint(150, 520), rnd.randint(140, 240)
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(255, 255, 255, 34))
    elif kind == "rings":
        cx, cy = rnd.randint(250, 950), rnd.randint(200, 480)
        for k in range(rnd.randint(5, 9)):
            r = 60 + k * rnd.randint(42, 58)
            d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=(255, 255, 255, max(24, 110 - k * 12)), width=rnd.choice([3, 5, 8]))
    else:
        bw = rnd.choice([56, 72, 90]); x = rnd.randint(-bw, 0)
        while x < w:
            bh = rnd.randint(120, 520)
            d.rounded_rectangle((x, h - bh, x + bw - 14, h + 30), radius=14, fill=(255, 255, 255, rnd.randint(22, 64)))
            x += bw
        cx, cy, r = rnd.randint(700, 1050), rnd.randint(110, 260), rnd.randint(70, 120)
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(255, 255, 255, 60))
    layer = layer.filter(ImageFilter.GaussianBlur(1.2))
    img = Image.alpha_composite(base.convert("RGBA"), layer).convert("RGB")
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out, "WEBP", quality=82)


USE_COMMONS_PHOTOS = False   # posts show the designed graphics (build/covers.py); set True to bring back the Commons photos in content/blog_images.json


def commons_pics(slug: str) -> list:
    """Photos chosen for a post from Wikimedia Commons (free to reuse), as web addresses that resize themselves. Off by default."""
    from urllib.parse import quote
    if not USE_COMMONS_PHOTOS:
        return []
    path = CONTENT / "blog_images.json"
    data = json.loads(path.read_text(encoding="utf8")) if path.exists() else {}
    out = []
    for e in data.get(slug, []):
        name = e["file"].replace(" ", "_")
        out.append({"url": "https://commons.wikimedia.org/wiki/Special:FilePath/" + quote(name, safe="()!,'._-") + "?width=1200",
                    "page": "https://commons.wikimedia.org/wiki/File:" + quote(name, safe="()!,'._-"), "alt": e["alt"]})
    return out


def load_articles(folder: str, photos: dict, kind: str) -> list[dict]:
    items = []
    for path in sorted((CONTENT / folder).glob("*.md")):
        meta, body = parse_front_matter(path.read_text(encoding="utf8"))
        words = len(re.findall(r"\w+", body))
        item = {
            "slug": path.stem,
            "title": meta["title"],
            "date": meta["date"],
            "date_label": date_label(meta["date"]),
            "year": meta["date"][:4],
            "summary": meta.get("summary", ""),
            "summary_short": shorten(meta.get("summary", ""), 150),
            "image": meta.get("image") or None,
            "location": meta.get("location", ""),
            "image_todo": meta.get("image_todo", ""),
            "body": body,
            "reading": max(1, math.ceil(words / 200)),
        }
        item["art"] = cover_art(item["title"], item["slug"])
        item["pics"] = [] if (item["image"] or item.get("cover_file")) or kind != "blog" else commons_pics(item["slug"])
        item["stock"] = None if (item["image"] or item.get("cover_file")) or kind != "blog" else {"url": f"assets/img/covers/{item['slug']}.svg", "alt": ""}
        if item["image"] and item["image"] not in photos:
            raise ValueError(f"{path.name}: unknown photo '{item['image']}' (add it to content/photos)")
        items.append(item)
    items.sort(key=lambda i: i["date"], reverse=True)
    return items


# --------------------------------------------------------------------------- #
# Company JSON data
# --------------------------------------------------------------------------- #
def load_company(photos: dict, total_lessons: int, course_count: int) -> dict:
    d = {p.stem: read_json(p) for p in (CONTENT / "company").glob("*.json")}
    for m in d["team"]:
        if m["photo"] not in photos:
            raise ValueError(f"team photo '{m['photo']}' missing")
    for f in d["faq"]:
        f.setdefault("slug", slugify(f["q"]))
    for t in d["testimonials"]:
        t.setdefault("slug", slugify(t["name"]))
    for t in d["tools"]:
        t["desc"] = t["desc"].replace("{lessons}", str(total_lessons)).replace("{courses}", str(course_count))
    sizes = logo_sizes()
    flat = []
    for group in ("schools", "orgs"):
        for p in d["partners"][group]:
            p["w"], p["h"] = sizes[p["logo"]]
            flat.append(p)
    d["partners_flat"] = flat
    d["faq_by"] = {f["slug"]: f for f in d["faq"]}
    return d
