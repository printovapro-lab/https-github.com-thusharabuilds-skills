#!/usr/bin/env python3
"""Build the AUCENZA child theme from tools/theme-source.json + the Twenty Twenty-Five reference copy.

What it writes into wp-build/themes/aucenza/ (everything else there is hand-built and never touched):
  theme.json                    our tokens + parent styles re-pointed to our slugs, deep-merged with our overrides
  templates/*.html              parent templates with slugs swapped (except HAND_BUILT)
  parts/*.html                  parent parts with slugs swapped (except HAND_BUILT)
  patterns/*.php                ONLY the parent patterns the templates/parts use (transitively), namespace -> aucenza/
  styles/blocks|sections/*.json parent block-style partials with slugs swapped

Re-run after every parent theme update, then grep the output for leftover parent slugs (the script does it).
"""
import json, re, sys, copy
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REF = ROOT / "reference" / "twentytwentyfive"
OUT = ROOT / "themes" / "aucenza"
SOURCE = ROOT / "tools" / "theme-source.json"

# Parent slug -> our slug.
COLORS = {"base": "surface", "contrast": "ink", "accent-1": "accent", "accent-2": "accent-soft",
          "accent-3": "dark", "accent-4": "ink-muted", "accent-5": "surface-soft", "accent-6": "line"}
SIZES = {"x-small": "xs", "small": "sm", "medium": "md", "large": "lg", "x-large": "xl", "xx-large": "xxl"}
FAMILIES = {"manrope": "body", "fira-code": "mono"}
# Parent spacing (px) -> nearest of ours: 10px->3(12), 20px->5(24), 30px->6(32), 30-50->8(48), 30-70->9(64), 50-90->10(80), 70-140->12(128)
SPACING = {"10": "2", "20": "3", "30": "5", "40": "6", "50": "8", "60": "9", "70": "10", "80": "12"}

HAND_BUILT = {"templates/front-page.html", "parts/header.html", "parts/navigation-overlay.html",
              "patterns/header-default.php", "patterns/navigation-overlay.php"}

def alt(keys):
    return "|".join(sorted(map(re.escape, keys), key=len, reverse=True))

def remap(s: str) -> str:
    c, z, f, sp = alt(COLORS), alt(SIZES), alt(FAMILIES), alt(SPACING)
    s = re.sub(rf"var:preset\|color\|({c})(?![\w-])", lambda m: f"var:preset|color|{COLORS[m[1]]}", s)
    s = re.sub(rf"--wp--preset--color--({c})(?![\w-])", lambda m: f"--wp--preset--color--{COLORS[m[1]]}", s)
    s = re.sub(rf'"(backgroundColor|textColor|borderColor|overlayBackgroundColor|overlayTextColor)":"({c})"',
               lambda m: f'"{m[1]}":"{COLORS[m[2]]}"', s)
    s = re.sub(rf"\bhas-({c})-(color|background-color|border-color)\b", lambda m: f"has-{COLORS[m[1]]}-{m[2]}", s)
    s = re.sub(rf"var:preset\|font-size\|({z})(?![\w-])", lambda m: f"var:preset|font-size|{SIZES[m[1]]}", s)
    s = re.sub(rf"--wp--preset--font-size--({z})(?![\w-])", lambda m: f"--wp--preset--font-size--{SIZES[m[1]]}", s)
    s = re.sub(rf'"fontSize":"({z})"', lambda m: f'"fontSize":"{SIZES[m[1]]}"', s)
    s = re.sub(rf"\bhas-({z})-font-size\b", lambda m: f"has-{SIZES[m[1]]}-font-size", s)
    s = re.sub(rf"var:preset\|font-family\|({f})(?![\w-])", lambda m: f"var:preset|font-family|{FAMILIES[m[1]]}", s)
    s = re.sub(rf"--wp--preset--font-family--({f})(?![\w-])", lambda m: f"--wp--preset--font-family--{FAMILIES[m[1]]}", s)
    s = re.sub(rf'"fontFamily":"({f})"', lambda m: f'"fontFamily":"{FAMILIES[m[1]]}"', s)
    s = re.sub(rf"\bhas-({f})-font-family\b", lambda m: f"has-{FAMILIES[m[1]]}-font-family", s)
    s = re.sub(rf"var:preset\|spacing\|({sp})(?![\w-])", lambda m: f"var:preset|spacing|{SPACING[m[1]]}", s)
    s = re.sub(rf"--wp--preset--spacing--({sp})(?![\w-])", lambda m: f"--wp--preset--spacing--{SPACING[m[1]]}", s)
    s = s.replace('"slug":"twentytwentyfive/', '"slug":"aucenza/')
    s = re.sub(r"(\* Slug:\s*)twentytwentyfive/", r"\1aucenza/", s)
    return s

def changed_leaves(node):
    """Keep only the leaves whose value the slug map changes (plus the path to them)."""
    if isinstance(node, dict):
        out = {}
        for k, v in node.items():
            r = changed_leaves(v)
            if r is not None:
                out[k] = r
        return out or None
    if isinstance(node, str):
        r = remap(node)
        return r if r != node else None
    return None

def deep_merge(base, over):
    for k, v in over.items():
        if isinstance(v, dict) and isinstance(base.get(k), dict):
            deep_merge(base[k], v)
        else:
            base[k] = copy.deepcopy(v)
    return base

def write(rel, text):
    if rel in HAND_BUILT:
        return
    p = OUT / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(text)
    written.append(rel)

written = []

# 1. theme.json
source = json.loads(SOURCE.read_text())
source.pop("$comment", None)
parent = json.loads((REF / "theme.json").read_text())
styles = changed_leaves(parent.get("styles", {})) or {}
deep_merge(styles, source["styles"])
theme = {"$schema": source["$schema"], "version": 3, "settings": source["settings"], "styles": styles,
         "templateParts": source["templateParts"]}
(OUT / "theme.json").write_text(json.dumps(theme, indent="\t", ensure_ascii=False) + "\n")
written.append("theme.json")

# 2. templates and parts
for folder in ("templates", "parts"):
    for f in sorted((REF / folder).glob("*.html")):
        write(f"{folder}/{f.name}", remap(f.read_text()))

# 3. only the patterns the templates/parts use, followed transitively
by_slug = {}
for f in (REF / "patterns").glob("*.php"):
    m = re.search(r"\* Slug:\s*(\S+)", f.read_text())
    if m:
        by_slug[m[1]] = f
needed, queue = set(), []
for folder in ("templates", "parts"):
    for f in (REF / folder).glob("*.html"):
        if f"{folder}/{f.name}" in HAND_BUILT:
            continue
        queue += re.findall(r'"slug":"(twentytwentyfive/[^"]+)"', f.read_text())
while queue:
    slug = queue.pop()
    if slug in needed or slug not in by_slug:
        continue
    needed.add(slug)
    queue += re.findall(r'"slug":"(twentytwentyfive/[^"]+)"', by_slug[slug].read_text())
for slug in sorted(needed):
    f = by_slug[slug]
    write(f"patterns/{f.name}", remap(f.read_text()))

# 4. block-style partials
for sub in ("blocks", "sections"):
    for f in sorted((REF / "styles" / sub).glob("*.json")):
        write(f"styles/{sub}/{f.name}", remap(f.read_text()))

# 5. leftover check: any parent slug still present in generated output?
#    Spacing "10" is skipped: it is also one of OUR slugs (parent 70 maps to it), so it can't be told apart.
CHECK_SPACING = {k: v for k, v in SPACING.items() if k != "10"}
left = []
pat = re.compile(rf"(var:preset\|color\|({alt(COLORS)})(?![\w-])|--wp--preset--color--({alt(COLORS)})(?![\w-])|"
                 rf"var:preset\|font-size\|({alt(SIZES)})(?![\w-])|var:preset\|spacing\|({alt(CHECK_SPACING)})(?![\w-])|"
                 rf"--wp--preset--spacing--({alt(CHECK_SPACING)})(?![\w-])|twentytwentyfive/)")
for rel in written:
    text = (OUT / rel).read_text()
    for m in pat.finditer(text):
        left.append(f"{rel}: {m[0]}")
print(f"wrote {len(written)} files; patterns copied: {len(needed)}")
print("leftover parent slugs:", left or "none")
sys.exit(1 if left else 0)
