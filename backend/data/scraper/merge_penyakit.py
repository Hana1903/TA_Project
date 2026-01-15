import json
import re
from pathlib import Path
from collections import defaultdict

# ========================
# PATH
# ========================

BASE_DIR = Path(__file__).resolve().parents[1]
IN_PATH = BASE_DIR / "penyakit_blocks_clean.json"
OUT_PATH = BASE_DIR / "penyakit_final.json"

# ========================
# HELPER
# ========================

SOURCE_PRIORITY = {
    "alodokter": 1,
    "halodoc": 2,
    "klikdokter": 3,
}

SECTION_ORDER = [
    "pengertian",
    "gejala",
    "penyebab",
    "diagnosis",
    "pencegahan",
    "pengobatan",
]


def slugify(text: str) -> str:
    text = text.lower()
    text = re.sub(r"[^a-z0-9\s-]", "", text)
    text = re.sub(r"\s+", "-", text).strip("-")
    return text

ALODOKTER_SUFFIXES = {
    "gejala",
    "penyebab",
    "diagnosis",
    "pencegahan",
    "pengobatan",
}

def get_slug(row: dict) -> str:
    url = row.get("url", "")
    if not url:
        return slugify(row.get("name", ""))

    parts = url.rstrip("/").split("/")
    last = parts[-1].lower()

    # khusus alodokter: buang suffix section
    if row.get("source") == "alodokter" and last in ALODOKTER_SUFFIXES:
        if len(parts) >= 2:
            return slugify(parts[-2])

    return slugify(last)

def section_has_data(sec: dict | None) -> bool:
    if not sec:
        return False
    return bool(sec.get("paragraphs") or sec.get("items"))


# ========================
# MAIN MERGE LOGIC
# ========================

def main():
    data = json.loads(IN_PATH.read_text(encoding="utf-8"))

    grouped = defaultdict(list)
    for row in data:
        slug = get_slug(row)
        grouped[slug].append(row)

    merged = []

    for slug, rows in grouped.items():
        # urutkan berdasarkan prioritas sumber
        rows.sort(key=lambda r: SOURCE_PRIORITY.get(r["source"], 99))

        name = rows[0]["name"]
        sources = [r["source"] for r in rows]

        final_sections = {}

        for sec in SECTION_ORDER:
            chosen = None
            for r in rows:
                sec_data = r["sections"].get(sec)
                if section_has_data(sec_data):
                    chosen = sec_data
                    break
            final_sections[sec] = chosen

        merged.append({
            "slug": slug,
            "name": name,
            "sources": sources,
            "sections": final_sections,
        })

    OUT_PATH.write_text(
        json.dumps(merged, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )

    print("✅ Merge selesai:")
    print("➡️", OUT_PATH)
    print("📦 Total penyakit:", len(merged))


if __name__ == "__main__":
    main()
