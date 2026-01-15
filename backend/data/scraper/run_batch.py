import json
from datetime import datetime, timezone
from pathlib import Path

from fetch import fetch_html
from parse_sections import parse_single_page, parse_alodokter  # ⬅️ TAMBAH parse_alodokter
from clean import normalize_sections

BASE_DIR = Path(__file__).resolve().parents[1]
DATA_DIR = BASE_DIR

SEEDS_PATH = DATA_DIR / "seeds.txt"
OUT_PATH = DATA_DIR / "penyakit_blocks.json"


def guess_source(url: str) -> str:
    u = url.lower()
    if "alodokter" in u:
        return "alodokter"
    if "halodoc" in u:
        return "halodoc"
    return "unknown"


def read_seeds() -> list[str]:
    urls = []
    for line in SEEDS_PATH.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        urls.append(line)
    return urls


def main():
    urls = read_seeds()
    results = []

    for url in urls:
        print("Scraping:", url)
        html = fetch_html(url)

        # ⬇️ BAGIAN PENTING: pilih parser berdasarkan domain
        if "alodokter.com" in url.lower():
            parsed = parse_alodokter(html, url)
        else:
            parsed = parse_single_page(html)

        clean_sections = normalize_sections(parsed["sections"])

        results.append({
            "name": parsed["title"],
            "source": guess_source(url),
            "url": url,
            "sections": clean_sections,
            "scraped_at": datetime.now(timezone.utc).isoformat(),
        })

    OUT_PATH.write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
    print("Saved:", OUT_PATH)


if __name__ == "__main__":
    main()
