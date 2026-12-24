"""Write zips/<slug>.zip for every template (the files attached to a release). Run: python tools/make_zips.py"""
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "zips"
OUT.mkdir(exist_ok=True)
for d in sorted(p for p in (ROOT / "templates").iterdir() if p.is_dir()):
    with zipfile.ZipFile(OUT / (d.name + ".zip"), "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(d.rglob("*")):
            rel = f.relative_to(d)
            if f.is_file() and not {"node_modules", ".next", "dist"} & set(rel.parts) and rel.parts[0] != "docs" and rel.name != "catalog-entry.json":
                z.write(f, Path(d.name) / rel)
print(len(list(OUT.glob("*.zip"))), "zips")
