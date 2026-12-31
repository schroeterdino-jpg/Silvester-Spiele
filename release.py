#!/usr/bin/env python3
"""Nach Aenderungen in web/ ausfuehren: erhoeht den Stand und schreibt web/version.txt."""
import hashlib, pathlib
web = pathlib.Path(__file__).parent / "web"
lst = web / "version.txt"
v = int(lst.read_text().split()[0]) + 1 if lst.exists() else 1
rows = [f"{hashlib.sha1(f.read_bytes()).hexdigest()} {f.relative_to(web).as_posix()}"
        for f in sorted(web.rglob("*")) if f.is_file() and f != lst]
lst.write_text("\n".join([str(v)] + rows) + "\n")
print("Stand", v, len(rows), "Dateien")
