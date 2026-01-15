import json
import re
import unicodedata
from pathlib import Path

# ========================
# KONFIGURASI FILE
# ========================

BASE_DIR = Path(__file__).resolve().parents[1]
IN_PATH = BASE_DIR / "penyakit_blocks.json"
OUT_PATH = BASE_DIR / "penyakit_blocks_clean.json"

# ========================
# UTIL CLEANING DASAR
# ========================

def _clean_text(text: str) -> str:
    if not text:
        return ""

    text = unicodedata.normalize("NFKC", text)
    text = text.replace("\xa0", " ")
    text = text.replace("Â", "")
    text = re.sub(r"\s+", " ", text).strip()
    return text

# ========================
# FILTER & BATAS PANJANG
# ========================

MAX_PARAGRAPHS = {
    "pengertian": 3,
    "gejala": 5,
    "penyebab": 5,
    "diagnosis": 5,
    "pencegahan": 5,
    "pengobatan": 5,
}

BLACKLIST_PATTERNS = [
    r"^artikel lainnya",
    r"^baca juga",
    r"^telusuri juga",
    r"^kenali",
    r"^klik gambar",
    r"^selengkapnya",
]

CUT_MARKERS = [
    "gejala",
    "penyebab",
    "diagnosis",
    "pengobatan",
    "pencegahan",
]

# ========================
# HELPER
# ========================

def _norm(text: str) -> str:
    return re.sub(r"\s+", " ", (text or "").strip()).lower()

def _should_drop(text: str) -> bool:
    t = _norm(text)
    if not t:
        return True
    for pat in BLACKLIST_PATTERNS:
        if re.search(pat, t):
            return True
    return False

def cut_pengertian(paragraphs: list[str]) -> list[str]:
    result = []
    for p in paragraphs:
        if any(m in p.lower() for m in CUT_MARKERS):
            break
        result.append(p)
    return result

def dedupe_keep_order(items: list[str]) -> list[str]:
    seen, out = set(), []
    for it in items:
        if it not in seen:
            seen.add(it)
            out.append(it)
    return out

# ========================
# NORMALISASI SECTION
# ========================

def normalize_sections(sections: dict, source: str) -> dict:
    cleaned = {}

    for sec_name, sec_data in sections.items():
        paras = sec_data.get("paragraphs") or []
        items = sec_data.get("items") or []

        cleaned_paras = []
        for p in paras:
            t = _clean_text(p)
            if not t or _should_drop(t):
                continue
            cleaned_paras.append(t)

        cleaned_items = []
        for it in items:
            t = _clean_text(it)
            if not t or _should_drop(t):
                continue
            cleaned_items.append(t)

        # potong pengertian panjang (khusus alodokter)
        if sec_name == "pengertian" and source == "alodokter":
            cleaned_paras = cut_pengertian(cleaned_paras)

        # batasi jumlah paragraf
        max_p = MAX_PARAGRAPHS.get(sec_name)
        if max_p:
            cleaned_paras = cleaned_paras[:max_p]

        cleaned_paras = dedupe_keep_order(cleaned_paras)
        cleaned_items = dedupe_keep_order(cleaned_items)

        if not cleaned_paras and not cleaned_items:
            cleaned[sec_name] = None
        else:
            cleaned[sec_name] = {
                "paragraphs": cleaned_paras,
                "items": cleaned_items,
            }

    return cleaned

# ========================
# MAIN
# ========================

def main():
    data = json.loads(IN_PATH.read_text(encoding="utf-8"))
    output = []

    for row in data:
        row["sections"] = normalize_sections(row["sections"], row["source"])
        output.append(row)

    OUT_PATH.write_text(
        json.dumps(output, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )

    print("✅ Post-clean selesai:")
    print("➡️", OUT_PATH)

if __name__ == "__main__":
    main()
