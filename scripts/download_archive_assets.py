#!/usr/bin/env python3
"""Download media listed in data/media_manifest.csv for a GitHub Release."""

from __future__ import annotations

import argparse
import csv
import shutil
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path


def download(row: dict[str, str], output_dir: Path) -> tuple[str, int]:
    destination = output_dir / row["file"]
    temporary = destination.with_suffix(destination.suffix + ".part")
    request = urllib.request.Request(
        row["source_url"], headers={"User-Agent": "romani-project-static-export/1.0"}
    )
    with urllib.request.urlopen(request, timeout=180) as response:
        with temporary.open("wb") as handle:
            shutil.copyfileobj(response, handle)
    if temporary.stat().st_size == 0:
        raise RuntimeError(f"Downloaded an empty file: {row['source_url']}")
    temporary.replace(destination)
    return destination.name, destination.stat().st_size


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--manifest", type=Path, default=Path("data/media_manifest.csv"))
    parser.add_argument("--output-dir", type=Path, required=True)
    parser.add_argument("--exclude-file", type=Path)
    parser.add_argument("--workers", type=int, default=8)
    args = parser.parse_args()
    args.output_dir.mkdir(parents=True, exist_ok=True)

    with args.manifest.open(encoding="utf-8", newline="") as handle:
        manifest = list(csv.DictReader(handle))
    if args.exclude_file and args.exclude_file.exists():
        existing = set(args.exclude_file.read_text(encoding="utf-8").splitlines())
        manifest = [row for row in manifest if row["file"] not in existing]
    print(f"Downloading {len(manifest)} missing archive assets")
    with ThreadPoolExecutor(max_workers=args.workers) as executor:
        downloads = executor.map(lambda row: download(row, args.output_dir), manifest)
        for filename, size in downloads:
            print(f"{filename}\t{size}")


if __name__ == "__main__":
    main()
