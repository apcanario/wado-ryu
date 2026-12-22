#!/usr/bin/env python3
"""Row PF2, 22 Dec 2026. Counts `const EX` of the page in each commit and archive copy named below, and the versions
that archive/html-versions/ holds. Reads only. Run from the root of the repo: python3 archive/2026-12-22-pf2-exercise-count.py"""
import json
import re
import subprocess
from pathlib import Path


def show(name, page):
    start = re.search(r"\bconst\s+EX\s*=\s*", page)
    data, _ = json.JSONDecoder().raw_decode(page, start.end())
    version = re.search(r"Handbook v(\d+)", page)
    print(f"{name:12} v{version.group(1) if version else '?'}: {sum(map(len, data.values()))} exercises in {len(data)} categories")
    return data


before = {}
for commit in "0be515a d2cee1a 2ac6949 57d383e 9da30e6 a81ee6b 3611e92 de023ae ef9a283".split():
    page = subprocess.run(["git", "show", f"{commit}:index.html"], capture_output=True, text=True, check=True).stdout
    data = show(commit, page)
    for gone in before.keys() - data.keys():
        print(f"             gone: {gone} ({len(before[gone])})")
    before = data
folder = Path("archive/html-versions")
for number in (7, 39, 57):
    show(f"archive v{number}", (folder / f"karate-handbook-v{number}.html").read_text(encoding="utf-8"))
files = sorted(folder.glob("*.html"))
kept = {int(re.search(r"-v(\d+)", f.name).group(1)) for f in files}
print(f"archive: {len(files)} files, {len(kept)} different versions; missing of v7 to v73: {sorted(set(range(7, 74)) - kept)}")
