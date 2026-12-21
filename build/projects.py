"""Academy projects: guided build-along projects written as Markdown.

A project is a folder in content/projects/<slug>/ holding numbered session files
(session-01.md, session-02.md, ...) and an optional project.json for the card text.
Adding a project = adding a folder. See docs/ADDING_PROJECTS.md.

The Markdown is turned into the same markup the lessons use (.v2-code-wrap with a copy
button, tk- syntax colours, .v2-table-wrap), so the existing lesson styles apply.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

import markdown
from bs4 import BeautifulSoup
from pygments import highlight
from pygments.formatters import HtmlFormatter
from pygments.lexers import get_lexer_by_name
from pygments.util import ClassNotFound

LANG_ALIASES = {"js": "javascript", "html": "html", "css": "css", "json": "json", "py": "python", "python": "python",
                "bash": "bash", "sh": "bash", "kotlin": "kotlin", "sql": "sql", "java": "java", "xml": "xml"}
SLUG_OK = re.compile(r"^[a-z0-9-]+$")
SESSION_FILE = re.compile(r"^session-(\d{1,3})\.md$")
TITLE_RE = re.compile(r"^#\s+(?:(?P<project>.+?)\s+Session\s+(?P<n>\d+)\s*:\s*)?(?P<title>.+?)\s*$")
COLOURS = {"html", "css", "js", "python", "scratch", "microbit", "android", "ai"}


def _slugify(value: str, separator: str = "-") -> str:
    value = re.sub(r"[^a-z0-9\s-]", "", value.lower())
    return re.sub(r"[\s-]+", separator, value).strip(separator)


def _highlight(code_text: str, lang: str) -> str | None:
    name = LANG_ALIASES.get(lang.lower())
    if not name:
        return None
    try:
        lexer = get_lexer_by_name(name)
    except ClassNotFound:
        return None
    return highlight(code_text, lexer, HtmlFormatter(nowrap=True, classprefix="tk-"))


def render_session_markdown(text: str) -> dict:
    """Markdown -> {title, project, kicker, html, headings:[{id,text}], words}."""
    lines = text.lstrip("\ufeff").splitlines()
    m = TITLE_RE.match(lines[0]) if lines and lines[0].startswith("# ") else None
    title = m.group("title") if m else ""
    project = (m.group("project") or "") if m else ""
    body = "\n".join(lines[1:] if m else lines)
    md = markdown.Markdown(extensions=["fenced_code", "tables", "sane_lists", "toc"],
                           extension_configs={"toc": {"slugify": _slugify, "permalink": False}})
    html = md.convert(body)
    soup = BeautifulSoup(f"<div id='root'>{html}</div>", "lxml")
    root = soup.select_one("#root")

    # the italic "Techbase Consultant Services · Session N of 12 · ..." line becomes the kicker
    kicker = ""
    first = next((c for c in root.children if getattr(c, "name", None)), None)
    if first is not None and first.name == "p" and first.find("em") and first.get_text(strip=True) == first.find("em").get_text(strip=True):
        kicker = first.get_text(strip=True)
        first.decompose()

    # code blocks -> the lesson code window with a copy button and build-time colours
    for pre in root.select("pre"):
        code = pre.find("code")
        if code is None:
            continue
        lang = next((c[9:] for c in (code.get("class") or []) if c.startswith("language-")), "") or "code"
        raw = code.get_text()
        coloured = _highlight(raw, lang)
        wrap = soup.new_tag("div", attrs={"class": "v2-code-wrap"})
        bar = BeautifulSoup(
            '<div class="v2-code-bar"><span class="v2-dot r" aria-hidden="true"></span><span class="v2-dot y" aria-hidden="true"></span>'
            '<span class="v2-dot g" aria-hidden="true"></span><span class="v2-code-lang"></span>'
            '<button class="copy-btn" type="button" data-action="copy" aria-label="Copy code"><svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg>'
            '<span data-label>Copy</span></button></div>', "lxml").select_one(".v2-code-bar")
        bar.select_one(".v2-code-lang").string = lang
        body_div = soup.new_tag("div", attrs={"class": "v2-code-body", "role": "region", "tabindex": "0", "aria-label": f"{lang} code"})
        new_pre = soup.new_tag("pre")
        new_code = soup.new_tag("code")
        if coloured is not None:
            # parse inside <pre> so runs of spaces (the indentation) are kept
            for child in list(BeautifulSoup("<pre>" + coloured + "</pre>", "lxml").pre.contents):
                new_code.append(child)
        else:
            new_code.string = raw
        new_pre.append(new_code)
        body_div.append(new_pre)
        wrap.append(bar)
        wrap.append(body_div)
        pre.replace_with(wrap)

    # wide tables scroll inside their own box on phones
    for table in root.select("table"):
        table["class"] = (table.get("class") or []) + ["v2-table"]
        holder = soup.new_tag("div", attrs={"class": "v2-table-wrap"})
        table.wrap(holder)

    # beginner-friendly step labels: Expectation / What to do / Explanation
    for p in root.select("p"):
        s = p.find("strong")
        if s is None or p.contents[0] is not s:
            continue
        label = s.get_text(strip=True).rstrip(":").lower()
        cls = {"expectation": "gn-expect", "explanation": "gn-explain", "what to do": "gn-do"}.get(label)
        if cls:
            p["class"] = (p.get("class") or []) + ["gn", cls]

    headings = [{"id": h.get("id", ""), "text": h.get_text(strip=True)} for h in root.select("h2") if h.get("id")]
    words = len(re.findall(r"\w+", root.get_text(" ")))
    out_html = root.decode_contents()
    return {"title": title, "project": project, "kicker": kicker, "html": out_html, "headings": headings, "words": words}


def load_projects(content_dir: Path) -> list[dict]:
    """Read every project folder. Returns projects sorted by their 'order' then title."""
    base = content_dir / "projects"
    projects: list[dict] = []
    if not base.is_dir():
        return projects
    for folder in sorted(p for p in base.iterdir() if p.is_dir()):
        slug = folder.name
        if not SLUG_OK.match(slug):
            raise SystemExit(f"Project folder name must be lowercase letters, numbers and dashes: {folder.name}")
        meta = {}
        if (folder / "project.json").exists():
            meta = json.loads((folder / "project.json").read_text(encoding="utf8"))
        files = sorted((int(SESSION_FILE.match(f.name).group(1)), f) for f in folder.iterdir() if SESSION_FILE.match(f.name))
        if not files:
            continue
        sessions = []
        for idx, (n, f) in enumerate(files, 1):
            r = render_session_markdown(f.read_text(encoding="utf8"))
            sessions.append({
                "n": idx, "file": f"session-{idx:02d}", "title": r["title"] or f"Session {idx}", "kicker": r["kicker"],
                "html": r["html"], "headings": r["headings"], "minutes": max(5, round(r["words"] / 180)),
                "source_project": r["project"],
            })
        first_title = sessions[0]["source_project"]
        title = meta.get("title") or first_title or slug.replace("-", " ").title()
        colour = meta.get("colour", "js")
        if colour not in COLOURS:
            colour = "js"
        total = len(sessions)
        minutes = sum(s["minutes"] for s in sessions)
        projects.append({
            "slug": slug, "progress_key": f"project-{slug}", "title": title,
            "tagline": meta.get("tagline", ""), "description": meta.get("description", ""),
            "level": meta.get("level", ""), "emoji": meta.get("emoji", "🛠️"), "colour": colour,
            "order": meta.get("order", 100), "tools": meta.get("tools", []), "outcomes": meta.get("outcomes", []),
            "needs": meta.get("needs", []), "sessions": sessions, "total": total, "minutes": minutes,
            "hours": max(1, round(minutes / 60)),
        })
    projects.sort(key=lambda p: (p["order"], p["title"].lower()))
    return projects
