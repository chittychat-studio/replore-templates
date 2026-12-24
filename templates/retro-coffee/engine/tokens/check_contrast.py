"""Check WCAG 2.x contrast for every theme in tokens/themes/*.css.

Python standard library only. Run from anywhere:

    python tokens/check_contrast.py            # table of every pair, exit 1 on any FAIL
    python tokens/check_contrast.py --quiet    # only failures and warnings

Each theme file holds the same light palette twice (base and explicit light) and the same dark
palette twice (explicit dark and OS dark). The script checks that the copies agree, then checks
these pairs in both modes:

    required (FAIL below the minimum)
      ink / bg, ink / surface, ink / surface-2   4.5  (text; 7.0 wanted for ink on bg, WARN below)
      muted / bg, muted / surface                 4.5  (secondary text)
      accent-ink / accent                         4.5  (button label on the accent fill)
      accent-text / bg, accent-text / surface     4.5  (links and accent words on the ground)
      field-ink / field                           4.5  (text on a colour field)
      border / bg                                 3.0  (WCAG 1.4.11, control outlines)
      focus / bg, focus / surface                 3.0  (focus ring)
    advisory (WARN below the minimum, never FAIL)
      accent / bg                                 3.0  (a light accent fill, such as lime, reads by
                                                        its label and shape, so its edge against the
                                                        ground is not required; noted for designers)

Original work for the Cardzo template engine.
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
THEMES = os.path.join(HERE, "themes")

REQUIRED = [
    ("ink", "bg", 4.5), ("ink", "surface", 4.5), ("ink", "surface-2", 4.5),
    ("muted", "bg", 4.5), ("muted", "surface", 4.5),
    ("accent-ink", "accent", 4.5),
    ("accent-text", "bg", 4.5), ("accent-text", "surface", 4.5),
    ("field-ink", "field", 4.5),
    ("border", "bg", 3.0),
    ("focus", "bg", 3.0), ("focus", "surface", 3.0),
]
ADVISORY = [("accent", "bg", 3.0)]
WANTED = {("ink", "bg"): 7.0}


def hex_to_rgb(h):
    h = h.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if len(h) != 6:
        raise ValueError("expected #rrggbb, got #" + h)
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def luminance(rgb):
    def lin(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (lin(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def ratio(a, b):
    la, lb = luminance(hex_to_rgb(a)), luminance(hex_to_rgb(b))
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


BLOCK = re.compile(r"([^{}]+)\{([^{}]*)\}")
VAR = re.compile(r"--([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\s*;")


def parse(path):
    """Return {'light': [dict, ...], 'dark': [dict, ...]} for every palette block in the file."""
    text = open(path, encoding="utf-8").read()
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    out = {"light": [], "dark": []}
    for sel, body in BLOCK.findall(text):
        values = dict(VAR.findall(body))
        if not values:
            continue
        scheme = re.search(r"color-scheme:\s*(light|dark)", body)
        mode = scheme.group(1) if scheme else ("dark" if "dark" in sel else "light")
        out[mode].append(values)
    return out


def main():
    quiet = "--quiet" in sys.argv
    files = sorted(f for f in os.listdir(THEMES) if f.endswith(".css"))
    fails = warns = checks = 0
    for f in files:
        name = f[:-4]
        blocks = parse(os.path.join(THEMES, f))
        for mode in ("light", "dark"):
            copies = blocks[mode]
            if not copies:
                print(f"FAIL {name} {mode}: no palette block found")
                fails += 1
                continue
            if any(c != copies[0] for c in copies[1:]):
                print(f"FAIL {name} {mode}: the copies of the palette differ")
                fails += 1
            pal = copies[0]
            rows = []
            for fg, bg, minimum in REQUIRED + ADVISORY:
                if fg not in pal or bg not in pal:
                    rows.append(("FAIL", f"--{fg} or --{bg} missing", 0, minimum))
                    fails += 1
                    continue
                r = ratio(pal[fg], pal[bg])
                checks += 1
                advisory = (fg, bg, minimum) in ADVISORY
                if r < minimum:
                    status = "WARN" if advisory else "FAIL"
                elif r < WANTED.get((fg, bg), 0):
                    status = "WARN"
                else:
                    status = "ok"
                if status == "FAIL":
                    fails += 1
                elif status == "WARN":
                    warns += 1
                rows.append((status, f"{fg} on {bg}", r, minimum))
            for status, label, r, minimum in rows:
                if quiet and status == "ok":
                    continue
                print(f"{status:4} {name:11} {mode:5} {label:26} {r:5.2f}:1  (min {minimum})")
    print(f"\n{len(files)} themes, {checks} pairs checked, {fails} FAIL, {warns} WARN")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
