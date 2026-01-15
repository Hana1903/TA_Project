import json
import re
import unicodedata
from pathlib import Path

import re
import unicodedata

def _clean_text(text: str) -> str:
    if not text:
        return ""

    # Normalisasi unicode (opsional tapi bagus)
    text = unicodedata.normalize("NFKC", text)

    # Hilangkan non-breaking space dan sejenisnya
    text = text.replace("\xa0", " ")

    # Hilangkan karakter 'Â' nyasar (mojibake)
    text = text.replace("Â", "")

    # Rapikan spasi berlebih
    text = re.sub(r"\s+", " ", text).strip()

    return text

# ===== Tambahan filter & batas panjang section =====

# batas maksimal paragraf per section biar nggak kepanjangan
MAX_PARAGRAPHS = {
    "pengertian": 3,   # definisi cukup 3 paragraf pertama
    "gejala": 5,
    "penyebab": 5,
    "diagnosis": 5,
    "pencegahan": 5,
    "pengobatan": 5,
}

# pola teks yang mau DIBUANG (promo, artikel lainnya, dll)
BLACKLIST_PATTERNS = [
    r"^artikel lainnya",          # Artikel Lainnya: ...
    r"^baca juga",                # Baca juga: ...
    r"^telusuri juga",            # Telusuri juga ...
    r"^kenali",                   # Kenali lebih jauh ...
    r"^klik gambar di bawah",     # Klik gambar di bawah ...
    r"^selengkapnya",             # Selengkapnya ...
]

def _norm_for_match(text: str) -> str:
    """Normalize untuk cek match blacklist (lowercase, trim)."""
    return re.sub(r"\s+", " ", (text or "").strip()).lower()

def _should_drop(text: str) -> bool:
    """True kalau paragraf/item ini harus dibuang (promo, artikel lainnya, dll)."""
    t = _norm_for_match(text)
    if not t:
        return True  # kosong juga kita buang

    for pat in BLACKLIST_PATTERNS:
        if re.search(pat, t):
            return True

    return False

DATA_DIR = Path(__file__).resolve().parents[1] / "data"
GLOSSARY_PATH = DATA_DIR / "glossary.json"

_ws_re = re.compile(r"\s+")
_leading_bullet_re = re.compile(r"^\s*(?:[-•●◦▪]|(\d+[\.\)]))\s*")

def load_glossary() -> dict:
    if GLOSSARY_PATH.exists():
        return json.loads(GLOSSARY_PATH.read_text(encoding="utf-8"))
    return {}

GLOSSARY = load_glossary()

def normalize_whitespace(text: str) -> str:
    text = (text or "").replace("\u00a0", " ")
    return _ws_re.sub(" ", text).strip()

def strip_leading_bullets(text: str) -> str:
    return _leading_bullet_re.sub("", text).strip()

def apply_glossary(text: str) -> str:
    for k, v in GLOSSARY.items():
        text = text.replace(k, v)
    return text

def clean_paragraph(text: str) -> str:
    return apply_glossary(normalize_whitespace(text))

def clean_item(text: str) -> str:
    text = normalize_whitespace(text)
    text = strip_leading_bullets(text)
    return apply_glossary(text)

def dedupe_keep_order(items: list[str]) -> list[str]:
    seen, out = set(), []
    for it in items:
        if it and it not in seen:
            seen.add(it)
            out.append(it)
    return out

def normalize_sections(sections: dict) -> dict:
    cleaned = {}

    for sec_name, sec_data in sections.items():
        paras = sec_data.get("paragraphs") or []
        items = sec_data.get("items") or []

        cleaned_paras = []
        for p in paras:
            # 1) bersihkan karakter aneh
            t = _clean_text(p)
            if not t:
                continue

            # 2) buang kalimat promo / "Artikel Lainnya", dsb
            if _should_drop(t):
                continue

            # 3) pakai pipeline lama (whitespace + glossary)
            t = clean_paragraph(t)
            if t:
                cleaned_paras.append(t)

        cleaned_items = []
        for it in items:
            t = _clean_text(it)
            if not t:
                continue
            if _should_drop(t):
                continue
            t = clean_item(t)
            if t:
                cleaned_items.append(t)

        # 4) batasi jumlah paragraf biar nggak kepanjangan
        max_par = MAX_PARAGRAPHS.get(sec_name)
        if max_par is not None and len(cleaned_paras) > max_par:
            cleaned_paras = cleaned_paras[:max_par]

        # 5) optional: hilangkan duplikat tapi tetap jaga urutan
        cleaned_paras = dedupe_keep_order(cleaned_paras)
        cleaned_items = dedupe_keep_order(cleaned_items)

        cleaned[sec_name] = {
            "paragraphs": cleaned_paras,
            "items": cleaned_items,
        }

    return cleaned
