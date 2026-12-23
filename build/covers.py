"""Designed vector covers for blog posts without a photo.

Every post gets its own illustration (a scene picked from its topic, with colours, details and background pattern that come from
its slug), written as a small SVG file. SVG stays sharp on every screen and costs a few KB. No text is drawn inside the picture, because
the post title already appears next to it and the page language can change.
"""
from __future__ import annotations

import colorsys
import math
import random
from pathlib import Path

W, H = 1200, 675

# theme -> (dark, mid, light, accent, accent2)
PALETTES = {
    "ai":        ("#1b1553", "#4b2bd1", "#b04be0", "#ffd166", "#7ef0ff"),
    "coding":    ("#0a2a63", "#1457d6", "#21c0d0", "#ffd166", "#8affc1"),
    "robotics":  ("#073f45", "#0f8b82", "#46cf92", "#ffd166", "#bff6ff"),
    "security":  ("#0e1d3f", "#2250b8", "#4f8cf0", "#8affc1", "#ffd166"),
    "learning":  ("#7a3606", "#d9700f", "#f6bd4a", "#fff3c4", "#2347e6"),
    "milestone": ("#5e1238", "#b3205b", "#f27a52", "#ffe28a", "#ffffff"),
    "tech":      ("#13306d", "#2347e6", "#7a5cff", "#7ef0ff", "#ffd166"),
}


def _shift(hex_colour: str, amount: int) -> str:
    c = hex_colour.lstrip("#")
    r, g, b = (max(0, min(255, int(c[i:i + 2], 16) + amount)) for i in (0, 2, 4))
    return f"#{r:02x}{g:02x}{b:02x}"


def _hue(hex_colour: str, degrees: float) -> str:
    c = hex_colour.lstrip("#")
    r, g, b = (int(c[i:i + 2], 16) / 255 for i in (0, 2, 4))
    h, l, sat = colorsys.rgb_to_hls(r, g, b)
    r, g, b = colorsys.hls_to_rgb((h + degrees / 360) % 1, l, sat)
    return f"#{round(r * 255):02x}{round(g * 255):02x}{round(b * 255):02x}"


def _floaters(rnd: random.Random, pal: tuple) -> str:
    """Small shapes (rings, plus signs, triangles, pills) scattered on the left and edges, different for every post."""
    out = []
    for _ in range(rnd.randint(6, 10)):
        x, y = rnd.choice([rnd.randint(30, 420), rnd.randint(30, W - 30)]), rnd.randint(30, H - 30)
        if x < 360 and y > 520:
            continue    # keep the card's bottom-left label clear
        col, op, kind = rnd.choice([pal[3], "#ffffff", pal[4]]), _f(rnd.uniform(.25, .6)), rnd.choice(["ring", "plus", "tri", "pill"])
        if kind == "ring":
            out.append(f'<circle cx="{x}" cy="{y}" r="{rnd.randint(10, 26)}" fill="none" stroke="{col}" stroke-width="5" opacity="{op}"/>')
        elif kind == "plus":
            r = rnd.randint(9, 18)
            out.append(f'<path d="M{x - r} {y}H{x + r}M{x} {y - r}V{y + r}" stroke="{col}" stroke-width="5" stroke-linecap="round" opacity="{op}"/>')
        elif kind == "tri":
            r = rnd.randint(12, 22)
            out.append(f'<polygon points="{x},{y - r} {x + r},{y + r} {x - r},{y + r}" fill="none" stroke="{col}" stroke-width="5" stroke-linejoin="round" opacity="{op}" transform="rotate({rnd.randint(0, 90)} {x} {y})"/>')
        else:
            out.append(f'<rect x="{x}" y="{y}" width="{rnd.randint(34, 70)}" height="12" rx="6" fill="{col}" opacity="{op}" transform="rotate({rnd.randint(-40, 40)} {x} {y})"/>')
    return "".join(out)


def _f(v: float) -> str:
    return f"{v:.1f}".rstrip("0").rstrip(".")


# --------------------------------------------------------------------------- #
# Backgrounds
# --------------------------------------------------------------------------- #
def _background(rnd: random.Random, pal: tuple) -> str:
    dark, mid, light, acc, acc2 = pal
    ang = rnd.choice([20, 35, 50, 125, 145])
    x2, y2 = math.cos(math.radians(ang)), math.sin(math.radians(ang))
    parts = [
        f'<defs><linearGradient id="bg" x1="0" y1="0" x2="{_f(abs(x2))}" y2="{_f(abs(y2))}"><stop offset="0" stop-color="{dark}"/><stop offset=".55" stop-color="{mid}"/><stop offset="1" stop-color="{light}"/></linearGradient>'
        f'<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'
        f'<linearGradient id="shine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity=".7"/></linearGradient>'
        f'<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{acc}"/><stop offset="1" stop-color="{_shift(acc, -70)}"/></linearGradient>'
        f'<filter id="drop" x="-20%" y="-20%" width="150%" height="160%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#000" flood-opacity=".32"/></filter></defs>',
        f'<rect width="{W}" height="{H}" fill="url(#bg)"/>',
    ]
    gx, gy = rnd.randint(640, 960), rnd.randint(200, 420)
    parts.append(f'<circle cx="{gx}" cy="{gy}" r="{rnd.randint(300, 400)}" fill="url(#glow)" opacity=".5"/>')
    pattern = rnd.choice(["dots", "rings", "diag", "blobs", "waves"])
    if pattern == "dots":
        gap = rnd.choice([40, 52, 64])
        dots = "".join(f'<circle cx="{x}" cy="{y}" r="2.4"/>' for x in range(20, W, gap) for y in range(20, H, gap))
        parts.append(f'<g fill="#fff" opacity=".16">{dots}</g>')
    elif pattern == "rings":
        cx, cy = rnd.randint(80, 360), rnd.randint(420, 620)
        parts.append('<g fill="none" stroke="#fff" opacity=".14">' + "".join(f'<circle cx="{cx}" cy="{cy}" r="{80 + k * 70}" stroke-width="{rnd.choice([2, 3, 5])}"/>' for k in range(7)) + "</g>")
    elif pattern == "diag":
        step = rnd.choice([46, 60, 78])
        parts.append('<g stroke="#fff" opacity=".12" stroke-width="3">' + "".join(f'<line x1="{x}" y1="0" x2="{x - 330}" y2="{H}"/>' for x in range(0, W + 400, step)) + "</g>")
    elif pattern == "blobs":
        parts.append('<g fill="#fff" opacity=".1">' + "".join(f'<circle cx="{rnd.randint(0, W)}" cy="{rnd.randint(0, H)}" r="{rnd.randint(50, 170)}"/>' for _ in range(7)) + "</g>")
    else:
        paths = ""
        for k in range(5):
            y0 = 120 + k * 120 + rnd.randint(-20, 20)
            paths += f'<path d="M0 {y0} C 300 {y0 - 70}, 600 {y0 + 70}, 900 {y0 - 20} S 1150 {y0 + 40}, 1200 {y0}" />'
        parts.append(f'<g fill="none" stroke="#fff" stroke-width="3" opacity=".14">{paths}</g>')
    return "".join(parts)


def _sparkles(rnd: random.Random, pal: tuple, avoid: tuple, n: int = 9) -> str:
    out = []
    for _ in range(n):
        x, y = rnd.randint(40, W - 40), rnd.randint(40, H - 40)
        if avoid[0] < x < avoid[2] and avoid[1] < y < avoid[3]:
            continue
        r = rnd.choice([6, 9, 12, 16])
        col = rnd.choice([pal[3], "#ffffff", pal[4]])
        out.append(f'<path d="M{x} {y - r} Q{x} {y} {x + r} {y} Q{x} {y} {x} {y + r} Q{x} {y} {x - r} {y} Q{x} {y} {x} {y - r}Z" fill="{col}" opacity="{_f(rnd.uniform(.55, .95))}"/>')
    return "".join(out)


# --------------------------------------------------------------------------- #
# Scenes (all drawn around the centre-right so the card's bottom-left chip stays clear)
# --------------------------------------------------------------------------- #
def _scene_ai(rnd, pal):
    dark, mid, light, acc, acc2 = pal
    cx, cy = 700, 330
    nodes = [(cx + math.cos(a) * r, cy + math.sin(a) * r * .78) for r, n in ((150, 7), (260, 9), (340, 8)) for a in [(i / n) * 2 * math.pi + rnd.uniform(0, .5) for i in range(n)]]
    lines = "".join(f'<line x1="{_f(cx)}" y1="{_f(cy)}" x2="{_f(x)}" y2="{_f(y)}"/>' for x, y in nodes[:7])
    for i, (x, y) in enumerate(nodes):
        for j in range(i + 1, len(nodes)):
            x2, y2 = nodes[j]
            if math.hypot(x - x2, y - y2) < 150:
                lines += f'<line x1="{_f(x)}" y1="{_f(y)}" x2="{_f(x2)}" y2="{_f(y2)}"/>'
    dots = "".join(f'<circle cx="{_f(x)}" cy="{_f(y)}" r="{rnd.choice([7, 9, 12])}" fill="{rnd.choice([acc, acc2, "#fff"])}"/>' for x, y in nodes)
    return (f'<g stroke="#fff" stroke-opacity=".38" stroke-width="2.5">{lines}</g>{dots}'
            f'<g filter="url(#drop)"><circle cx="{cx}" cy="{cy}" r="118" fill="url(#shine)" opacity=".16"/><circle cx="{cx}" cy="{cy}" r="92" fill="{acc2}" opacity=".35"/>'
            f'<circle cx="{cx}" cy="{cy}" r="70" fill="url(#shine)"/></g>'
            f'<path d="M{cx - 30} {cy + 8} q0 -34 30 -34 q30 0 30 34 q0 20 -14 28 v10 h-32 v-10 q-14 -8 -14 -28z" fill="{mid}"/>'
            f'<path d="M{cx - 14} {cy + 56} h28 M{cx - 12} {cy + 66} h24" stroke="{mid}" stroke-width="5" stroke-linecap="round"/>'
            f'<g fill="none" stroke="{acc}" stroke-width="3" stroke-linecap="round"><path d="M{cx - 14} {cy - 4} q6 -10 14 0 t14 0"/></g>')


def _scene_coding(rnd, pal):
    dark, mid, light, acc, acc2 = pal
    x, y, w, h = 500, 150, 540, 380
    cols = [acc, acc2, "#ff8fa3", "#c4b5fd", "#ffffff"]
    rows, ry = "", y + 98
    for i in range(8):
        indent = rnd.choice([0, 0, 28, 56])
        x0 = x + 34 + indent
        for _ in range(rnd.randint(2, 4)):
            ln = rnd.choice([40, 64, 90, 130, 170])
            if x0 + ln > x + w - 30:
                break
            rows += f'<rect x="{x0}" y="{ry}" width="{ln}" height="14" rx="7" fill="{rnd.choice(cols)}" opacity=".92"/>'
            x0 += ln + 14
        ry += 32
    return (f'<g filter="url(#drop)"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="26" fill="#0b1226" opacity=".92"/>'
            f'<rect x="{x}" y="{y}" width="{w}" height="58" rx="26" fill="#17203d"/><rect x="{x}" y="{y + 30}" width="{w}" height="28" fill="#17203d"/></g>'
            f'<circle cx="{x + 34}" cy="{y + 29}" r="9" fill="#ff6b6b"/><circle cx="{x + 62}" cy="{y + 29}" r="9" fill="{acc}"/><circle cx="{x + 90}" cy="{y + 29}" r="9" fill="#46e0a0"/>'
            f'{rows}'
            f'<g fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" filter="url(#drop)"><polyline points="420,300 340,370 420,440"/></g>'
            f'<circle cx="{x + w - 10}" cy="{y + h - 20}" r="62" fill="{acc}" filter="url(#drop)"/>'
            f'<g fill="none" stroke="{dark}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"><polyline points="{x + w - 32},{y + h - 38} {x + w - 52},{y + h - 20} {x + w - 32},{y + h - 2}"/><polyline points="{x + w + 12},{y + h - 38} {x + w + 32},{y + h - 20} {x + w + 12},{y + h - 2}"/><line x1="{x + w - 6}" y1="{y + h - 44}" x2="{x + w - 14}" y2="{y + h + 4}"/></g>')


def _gear(cx, cy, r, teeth, fill, opacity):
    pts = []
    for i in range(teeth * 4):
        a = i / (teeth * 4) * 2 * math.pi
        rr = r * (1.0 if i % 4 in (0, 1) else .82)
        pts.append(f"{_f(cx + math.cos(a) * rr)},{_f(cy + math.sin(a) * rr)}")
    return f'<polygon points="{" ".join(pts)}" fill="{fill}" opacity="{opacity}"/><circle cx="{cx}" cy="{cy}" r="{_f(r * .32)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="6"/>'


def _scene_robotics(rnd, pal):
    dark, mid, light, acc, acc2 = pal
    cx, cy = 720, 340
    return (_gear(560, 470, 130, 10, "#fff", .14) + _gear(930, 220, 95, 8, "#fff", .16) + _gear(880, 520, 70, 8, acc, .35)
            + f'<g filter="url(#drop)"><line x1="{cx}" y1="{cy - 230}" x2="{cx}" y2="{cy - 150}" stroke="#fff" stroke-width="10" stroke-linecap="round"/>'
            f'<circle cx="{cx}" cy="{cy - 245}" r="22" fill="{acc}"/>'
            f'<rect x="{cx - 190}" y="{cy - 150}" width="380" height="300" rx="76" fill="url(#shine)"/>'
            f'<rect x="{cx - 232}" y="{cy - 40}" width="42" height="96" rx="21" fill="{acc2}"/><rect x="{cx + 190}" y="{cy - 40}" width="42" height="96" rx="21" fill="{acc2}"/></g>'
            f'<rect x="{cx - 150}" y="{cy - 108}" width="300" height="170" rx="52" fill="#0b1830"/>'
            f'<circle cx="{cx - 62}" cy="{cy - 26}" r="34" fill="{acc2}"/><circle cx="{cx + 62}" cy="{cy - 26}" r="34" fill="{acc2}"/>'
            f'<circle cx="{cx - 62}" cy="{cy - 26}" r="14" fill="#fff"/><circle cx="{cx + 62}" cy="{cy - 26}" r="14" fill="#fff"/>'
            f'<path d="M{cx - 60} {cy + 24} q60 40 120 0" stroke="{acc}" stroke-width="10" fill="none" stroke-linecap="round"/>'
            f'<g stroke="{mid}" stroke-width="7" stroke-linecap="round"><line x1="{cx - 90}" y1="{cy + 100}" x2="{cx + 90}" y2="{cy + 100}"/><line x1="{cx - 60}" y1="{cy + 124}" x2="{cx + 60}" y2="{cy + 124}"/></g>')


def _scene_security(rnd, pal):
    dark, mid, light, acc, acc2 = pal
    cx, cy = 720, 330
    circuits = ""
    for k in range(6):
        y = 150 + k * 80
        x0 = rnd.choice([420, 470, 520]); x1 = x0 - rnd.randint(70, 180)
        circuits += f'<polyline points="{x0},{y} {x0 + 50},{y} {x0 + 90},{y + 40}"/><circle cx="{x1}" cy="{y}" r="7" fill="{acc2}" stroke="none"/><line x1="{x1}" y1="{y}" x2="{x0}" y2="{y}"/>'
        xr = rnd.choice([990, 1030, 1070])
        circuits += f'<polyline points="{xr},{y + 20} {xr + 50},{y + 20} {xr + 90},{y - 20}"/><circle cx="{xr + 130}" cy="{y - 20}" r="7" fill="{acc2}" stroke="none"/>'
    return (f'<g stroke="#fff" stroke-opacity=".28" stroke-width="3" fill="none">{circuits}</g>'
            f'<g filter="url(#drop)"><path d="M{cx} {cy - 230} L{cx + 190} {cy - 160} V{cy + 20} C{cx + 190} {cy + 140} {cx + 90} {cy + 210} {cx} {cy + 250} C{cx - 90} {cy + 210} {cx - 190} {cy + 140} {cx - 190} {cy + 20} V{cy - 160} Z" fill="url(#shine)"/></g>'
            f'<path d="M{cx} {cy - 190} L{cx + 152} {cy - 134} V{cy + 18} C{cx + 152} {cy + 116} {cx + 72} {cy + 176} {cx} {cy + 208} Z" fill="{mid}"/>'
            f'<path d="M{cx} {cy - 190} L{cx - 152} {cy - 134} V{cy + 18} C{cx - 152} {cy + 116} {cx - 72} {cy + 176} {cx} {cy + 208} Z" fill="{_shift(mid, -26)}"/>'
            f'<circle cx="{cx}" cy="{cy - 14}" r="52" fill="{acc}"/><rect x="{cx - 13}" y="{cy - 4}" width="26" height="70" rx="13" fill="{acc}"/>'
            f'<circle cx="{cx}" cy="{cy - 22}" r="20" fill="{dark}"/><rect x="{cx - 8}" y="{cy - 20}" width="16" height="52" rx="8" fill="{dark}"/>'
            f'<g fill="none" stroke="{acc2}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><polyline points="{cx + 130},{cy + 150} {cx + 170},{cy + 190} {cx + 240},{cy + 110}"/></g>')


def _scene_learning(rnd, pal):
    dark, mid, light, acc, acc2 = pal
    cx, cy = 720, 400
    lines = "".join(f'<line x1="{cx - 210}" y1="{cy - 60 + k * 36}" x2="{cx - 50}" y2="{cy - 78 + k * 36}"/><line x1="{cx + 50}" y1="{cy - 78 + k * 36}" x2="{cx + 210}" y2="{cy - 60 + k * 36}"/>' for k in range(4))
    return (f'<g filter="url(#drop)"><path d="M{cx} {cy - 70} C{cx - 90} {cy - 120} {cx - 200} {cy - 110} {cx - 270} {cy - 70} V{cy + 140} C{cx - 200} {cy + 100} {cx - 90} {cy + 90} {cx} {cy + 140} C{cx + 90} {cy + 90} {cx + 200} {cy + 100} {cx + 270} {cy + 140} V{cy - 70} C{cx + 200} {cy - 110} {cx + 90} {cy - 120} {cx} {cy - 70} Z" fill="url(#shine)"/></g>'
            f'<line x1="{cx}" y1="{cy - 70}" x2="{cx}" y2="{cy + 140}" stroke="{mid}" stroke-width="6" stroke-opacity=".5"/>'
            f'<g stroke="{mid}" stroke-width="7" stroke-linecap="round" stroke-opacity=".55">{lines}</g>'
            f'<g filter="url(#drop)"><polygon points="{cx},{cy - 250} {cx + 170},{cy - 180} {cx},{cy - 110} {cx - 170},{cy - 180}" fill="{dark}"/>'
            f'<path d="M{cx - 98} {cy - 148} v56 q98 54 196 0 v-56 l-98 40z" fill="{_shift(dark, 30)}"/></g>'
            f'<line x1="{cx + 150}" y1="{cy - 168}" x2="{cx + 150}" y2="{cy - 78}" stroke="{acc}" stroke-width="8" stroke-linecap="round"/><circle cx="{cx + 150}" cy="{cy - 66}" r="13" fill="{acc}"/>'
            f'<g transform="rotate(32 {cx + 330} {cy - 20})"><rect x="{cx + 300}" y="{cy - 160}" width="26" height="200" rx="6" fill="{acc}"/><polygon points="{cx + 300},{cy + 40} {cx + 326},{cy + 40} {cx + 313},{cy + 84}" fill="#fff"/><rect x="{cx + 300}" y="{cy - 160}" width="26" height="34" rx="6" fill="#ff8fa3"/></g>')


def _scene_milestone(rnd, pal):
    dark, mid, light, acc, acc2 = pal
    cx, cy = 720, 350
    rays = "".join(f'<polygon points="{cx},{cy} {_f(cx + math.cos(a) * 520)},{_f(cy + math.sin(a) * 520)} {_f(cx + math.cos(a + .1) * 520)},{_f(cy + math.sin(a + .1) * 520)}" />' for a in [i / 14 * 2 * math.pi for i in range(14)])
    bits = []
    for _ in range(26):
        px, py = rnd.randint(330, 1130), rnd.randint(60, 600)
        bits.append(f'<rect x="{px}" y="{py}" width="{rnd.choice([10, 14, 18])}" height="{rnd.choice([6, 8])}" rx="2" fill="{rnd.choice([acc, "#fff", pal[4], "#7ef0ff"])}" transform="rotate({rnd.randint(0, 180)} {px} {py})" opacity=".9"/>')
    confetti = "".join(bits)
    return (f'<g fill="#fff" opacity=".1">{rays}</g>{confetti}'
            f'<g filter="url(#drop)"><path d="M{cx - 130} {cy - 190} h260 v110 c0 90 -60 150 -130 166 c-70 -16 -130 -76 -130 -166z" fill="url(#gold)"/>'
            f'<path d="M{cx - 130} {cy - 150} h-60 c-30 0 -34 70 20 100 c30 16 60 20 74 18" fill="none" stroke="{acc}" stroke-width="20" stroke-linecap="round"/>'
            f'<path d="M{cx + 130} {cy - 150} h60 c30 0 34 70 -20 100 c-30 16 -60 20 -74 18" fill="none" stroke="{acc}" stroke-width="20" stroke-linecap="round"/>'
            f'<rect x="{cx - 20}" y="{cy + 80}" width="40" height="70" fill="{acc}"/><rect x="{cx - 100}" y="{cy + 150}" width="200" height="34" rx="12" fill="{_shift(acc, -40)}"/><rect x="{cx - 140}" y="{cy + 184}" width="280" height="44" rx="14" fill="{dark}"/></g>'
            f'<polygon points="{cx},{cy - 150} {cx + 26},{cy - 96} {cx + 84},{cy - 90} {cx + 40},{cy - 50} {cx + 54},{cy + 8} {cx},{cy - 22} {cx - 54},{cy + 8} {cx - 40},{cy - 50} {cx - 84},{cy - 90} {cx - 26},{cy - 96}" fill="#fff" opacity=".92"/>')


def _scene_tech(rnd, pal):
    dark, mid, light, acc, acc2 = pal
    cx, cy = 720, 340
    bars = "".join(f'<rect x="{cx - 200 + i * 66}" y="{cy + 40 - h}" width="40" height="{h}" rx="10" fill="{c}"/>' for i, (h, c) in enumerate(zip([70, 120, 95, 160, 135, 200], [acc2, acc, acc2, acc, "#fff", acc])))
    chip = f'<g filter="url(#drop)"><rect x="{cx + 190}" y="{cy - 270}" width="140" height="140" rx="26" fill="#0b1226"/><rect x="{cx + 222}" y="{cy - 238}" width="76" height="76" rx="14" fill="{acc}"/></g>'
    pins = "".join(f'<rect x="{cx + 205 + i * 28}" y="{cy - 292}" width="10" height="22" rx="3" fill="#fff" opacity=".7"/><rect x="{cx + 205 + i * 28}" y="{cy - 130}" width="10" height="22" rx="3" fill="#fff" opacity=".7"/>' for i in range(4))
    return (f'<g filter="url(#drop)"><rect x="{cx - 270}" y="{cy - 190}" width="540" height="340" rx="30" fill="#0b1226"/><rect x="{cx - 250}" y="{cy - 170}" width="500" height="300" rx="18" fill="{mid}"/></g>'
            f'<rect x="{cx - 250}" y="{cy - 170}" width="500" height="300" rx="18" fill="url(#glow)" opacity=".25"/>{bars}'
            f'<polyline points="{cx - 190},{cy - 90} {cx - 110},{cy - 120} {cx - 30},{cy - 60} {cx + 60},{cy - 130} {cx + 190},{cy - 80}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>'
            f'<path d="M{cx - 320} {cy + 150} h640 l-40 50 h-560z" fill="#e4e9f6"/><rect x="{cx - 70}" y="{cy + 150}" width="140" height="14" rx="7" fill="#aab4cf"/>' + chip + pins)


SCENES = {"ai": _scene_ai, "coding": _scene_coding, "robotics": _scene_robotics, "security": _scene_security,
          "learning": _scene_learning, "milestone": _scene_milestone, "tech": _scene_tech}


def make_cover_svg(slug: str, theme: str, out: Path) -> None:
    rnd = random.Random(slug)
    base = PALETTES.get(theme, PALETTES["tech"])
    shift, turn = rnd.randint(-18, 18), rnd.randint(-20, 20)
    pal = tuple(_hue(_shift(c, shift), turn) if i < 3 else c for i, c in enumerate(base))
    scene = SCENES.get(theme, _scene_tech)(random.Random(slug + "scene"), pal)
    # every post gets its own placement of the scene: mirrored or not, a different size and position
    mirror, scale = rnd.choice([1, 1, -1]), rnd.uniform(.86, 1.08)
    dx, dy = rnd.randint(-70, 40), rnd.randint(-24, 24)
    cx, cy = 720, 340
    place = f'translate({dx} {dy}) translate({cx} {cy}) scale({_f(scale * mirror) if False else round(scale * mirror, 3)} {round(scale, 3)}) translate({-cx} {-cy})'
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-hidden="true">'
           + _background(rnd, pal) + _sparkles(rnd, pal, (380, 60, 1180, 640)) + _floaters(rnd, pal)
           + f'<g transform="{place}">{scene}</g></svg>')
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(svg, encoding="utf8")
