#!/usr/bin/env python3
"""Stamp a content hash onto every stylesheet and script link.

WHY THIS EXISTS. On 2026-12-30 one deploy removed `.home-links` from the HTML
and, in the same change, moved the rule that centres the Florida disclosure
from `.home-links+.florida-disclosure` to `.hero+.florida-disclosure`. Both
halves were correct in the repo. In a browser holding the PREVIOUS styles.css
neither selector matched, so the base rule applied and the disclosure rendered
left-aligned with no space above the footer -- 128px out of place on a wide
screen.

HTML and CSS ship together and cache SEPARATELY. That asymmetry is the whole
hazard: a returning visitor can hold any older stylesheet while receiving the
newest markup.

Stamping `?v=<hash of the file>` makes the URL change whenever the bytes
change, so a stale pairing is not expressible. Run it before publishing; CI
runs it and fails if the committed stamps are out of date.

    python3 tool/stamp-assets.py          # rewrite the HTML in place
    python3 tool/stamp-assets.py --check  # exit 1 if any stamp is stale
"""
import hashlib
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
ASSETS = ("styles.css", "navigation.js")


def digest(name: str) -> str:
    return hashlib.sha256((ROOT / name).read_bytes()).hexdigest()[:12]


def main() -> int:
    check = "--check" in sys.argv
    want = {a: digest(a) for a in ASSETS}
    pages = sorted(ROOT.glob("*.html"))
    if not pages:
        print("stamp-assets: no .html at the repo root -- refusing to pass "
              "silently", file=sys.stderr)
        return 2

    stale, stamped, seen = [], [], {a: 0 for a in ASSETS}
    for page in pages:
        text = original = page.read_text(encoding="utf-8")
        for asset, h in want.items():
            # href="/styles.css" or href="/styles.css?v=abc123"
            pattern = re.compile(r'(["\'])/' + re.escape(asset) + r'(\?v=[0-9a-f]+)?\1')
            found = pattern.findall(text)
            seen[asset] += len(found)
            text = pattern.sub(lambda m: f'{m.group(1)}/{asset}?v={h}{m.group(1)}', text)
        if text != original:
            (stale if check else stamped).append(page.name)
            if not check:
                page.write_text(text, encoding="utf-8")

    for asset, count in seen.items():
        if count == 0:
            print(f"stamp-assets: no reference to /{asset} found in any page -- "
                  f"this check would pass by looking at nothing", file=sys.stderr)
            return 2

    if check:
        if stale:
            print("stamp-assets: STALE stamps in " + ", ".join(stale))
            print("  run: python3 tool/stamp-assets.py")
            return 1
        print(f"stamp-assets: all stamps current ({', '.join(f'{a}={h}' for a, h in want.items())})")
        return 0

    print(f"stamp-assets: {', '.join(f'{a}={h}' for a, h in want.items())}")
    print("  updated: " + (", ".join(stamped) if stamped else "nothing (already current)"))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
