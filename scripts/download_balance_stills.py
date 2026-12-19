#!/usr/bin/env python3
"""Download unique Wikimedia stills for the five balance-wave cases."""
from __future__ import annotations

import hashlib
import json
import subprocess
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
UA = "MathBuilder2FilmBot/1.0 (educational; local rebuild)"

# case_id -> list of (dest filename, Commons search query)
QUERIES = {
    "payroll-2-0": [
        ("nashville-skyline.jpg", "Nashville skyline photograph"),
        ("coffee-cup.jpg", "cup of coffee photograph"),
        ("smartphone.jpg", "smartphone on table photograph"),
        ("shop-sign.jpg", "shop sign storefront photograph"),
        ("door-keys.jpg", "keys in door lock photograph"),
        ("trade-show.jpg", "trade show booth exhibition photograph"),
        ("sales-floor.jpg", "retail shop interior photograph"),
    ],
    "nuclear-waste": [
        ("hearing-room.jpg", "congressional hearing room photograph"),
        ("witness-table.jpg", "witness table hearing photograph"),
        ("commission-row.jpg", "officials seated hearing photograph"),
        ("storage-folders.jpg", "file folders stacked photograph"),
        ("freight-rail.jpg", "freight train railroad photograph"),
    ],
    "house-plans": [
        ("family-rv.jpg", "recreational vehicle campsite photograph"),
        ("campfire.jpg", "campfire evening photograph"),
        ("floor-plans.jpg", "architectural floor plan drawing"),
        ("loan-papers.jpg", "paperwork documents table photograph"),
        ("lumber-stack.jpg", "stacked lumber wood yard photograph"),
    ],
    "travel-planner": [
        ("boulder-kitchen.jpg", "home kitchen interior photograph"),
        ("christmas-tree.jpg", "decorated christmas tree photograph"),
        ("legal-pad.jpg", "legal pad notebook pen photograph"),
        ("sealed-envelope.jpg", "envelope letter photograph"),
        ("theme-park.jpg", "theme park entrance photograph"),
        ("birthday-cake.jpg", "birthday cake candles photograph"),
    ],
    "cinema": [
        ("popcorn-lobby.jpg", "movie theater popcorn photograph"),
        ("cinema-office.jpg", "office desk laptop photograph"),
        ("theater-seats.jpg", "cinema auditorium seats photograph"),
        ("showtime-board.jpg", "cinema showtimes display photograph"),
        ("film-folders.jpg", "manila folders desk photograph"),
        ("distributor-mail.jpg", "laptop email screen photograph"),
    ],
}


def existing_md5s() -> set[str]:
    hashes = set()
    images = ROOT / "public" / "images"
    for path in images.rglob("*"):
        if path.is_file() and path.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp", ".gif"}:
            hashes.add(hashlib.md5(path.read_bytes()).hexdigest())
    return hashes


def api_search(query: str) -> list[str]:
    params = {
        "action": "query",
        "format": "json",
        "generator": "search",
        "gsrsearch": f"{query} filetype:bitmap",
        "gsrnamespace": "6",
        "gsrlimit": "12",
        "prop": "imageinfo",
        "iiprop": "url|mime|size",
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    last_error = None
    data = {}
    for attempt in range(8):
        try:
            with urllib.request.urlopen(req, timeout=40) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            last_error = None
            break
        except Exception as exc:  # noqa: BLE001
            last_error = exc
            time.sleep(2.5 * (attempt + 1))
    if last_error:
        raise last_error
    pages = (data.get("query") or {}).get("pages") or {}
    titles = []
    for page in pages.values():
        title = page.get("title") or ""
        info = (page.get("imageinfo") or [{}])[0]
        mime = info.get("mime") or ""
        if mime.startswith("image/") and title.startswith("File:"):
            titles.append(title[5:])
    return titles


def download(file_name: str, dest: Path) -> bool:
    encoded = urllib.parse.quote(file_name.replace(" ", "_"))
    url = f"https://commons.wikimedia.org/wiki/Special:FilePath/{encoded}?width=1280"
    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp = dest.with_suffix(dest.suffix + ".part")
    result = subprocess.run(
        ["curl", "-fsSL", "-A", UA, "-o", str(tmp), url],
        check=False,
        capture_output=True,
    )
    if result.returncode != 0 or not tmp.exists() or tmp.stat().st_size < 2000:
        if tmp.exists():
            tmp.unlink()
        return False
    raw = tmp.read_bytes()
    if raw[:3] != b"\xff\xd8\xff" and raw[:8] != b"\x89PNG\r\n\x1a\n" and raw[:4] != b"RIFF":
        tmp.unlink()
        return False
    tmp.replace(dest)
    # Convert non-jpeg to jpeg via sips when needed so frames load as photographs.
    if dest.read_bytes()[:3] != b"\xff\xd8\xff":
        converted = dest.with_suffix(".converted.jpg")
        conv = subprocess.run(
            ["sips", "-s", "format", "jpeg", str(dest), "--out", str(converted)],
            check=False,
            capture_output=True,
        )
        if conv.returncode == 0 and converted.exists() and converted.stat().st_size > 2000:
            converted.replace(dest)
        elif converted.exists():
            converted.unlink()
    return dest.exists() and dest.stat().st_size > 2000 and dest.read_bytes()[:3] == b"\xff\xd8\xff"


def main() -> None:
    used = existing_md5s()
    used_titles: set[str] = set()
    for case_id, items in QUERIES.items():
        out_dir = ROOT / "public" / "images" / case_id
        out_dir.mkdir(parents=True, exist_ok=True)
        for dest_name, query in items:
            dest = out_dir / dest_name
            if dest.exists() and dest.stat().st_size > 2000:
                digest = hashlib.md5(dest.read_bytes()).hexdigest()
                used.add(digest)
                print("keep", dest.relative_to(ROOT))
                continue
            titles = api_search(query)
            time.sleep(1.6)
            saved = False
            for title in titles:
                if title in used_titles:
                    continue
                if download(title, dest):
                    digest = hashlib.md5(dest.read_bytes()).hexdigest()
                    if digest in used:
                        dest.unlink()
                        continue
                    used.add(digest)
                    used_titles.add(title)
                    print("saved", dest.relative_to(ROOT), "from", title, dest.stat().st_size)
                    saved = True
                    break
                time.sleep(0.2)
            if not saved:
                print("FAILED", case_id, dest_name, "query", query, "candidates", titles[:5])
    print("done")


if __name__ == "__main__":
    main()
