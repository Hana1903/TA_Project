# convert_penyakit.py
# Python 3.9+
# pip install pandas openpyxl ftfy

from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Dict, List, Tuple

import pandas as pd
from ftfy import fix_text


# =========================
# CONFIG
# =========================
INPUT_XLSX = "data/penyakit_terbaru.xlsx"
OUTPUT_JSON = "penyakit_blocks.json"

COLUMNS = ["nama", "pengertian", "gejala", "penyebab", "diagnosis", "pengobatan", "pencegahan"]

HEADERS = [
    "Pengertian",
    "Gejala",
    "Penyebab",
    "Diagnosis",
    "Pengobatan",
    "Pencegahan",
    "Kapan harus ke dokter",
    "Komplikasi",
    "Di agnosis",  # typo yang kadang muncul
]

# =========================
# TA-SAFE CLEANING CONFIG
# =========================

# hapus kalimat CTA / noise yang tidak cocok untuk TA
DROP_TEXT_PATTERNS = [
    r"\bchat\s+bersama\s+dokter\b",
    r"\bkonsultasi\b.*\bdokter\b",
    r"\bklik\b.*\b(di\s+sini|tautan|link)\b",
    r"\bdownload\b",
    r"\bpromo\b",
]

# perbaikan spesifik yang sering muncul di dataset (aman karena exact word)
EXACT_WORD_FIX = {
    "luaradalah": "luar adalah",
    "dokterjika": "dokter jika",
    "kedokterjika": "ke dokter jika",
    "adabenjolan": "ada benjolan",
    "asupanseratdari": "asupan serat dari",
    "menentukandiagnosis": "menentukan diagnosis",
    "krimkortikosteroid": "krim kortikosteroid",
    "obatpencahar": "obat pencahar",
    "tindakanoperasi": "tindakan operasi",
    "proseduroperasi": "prosedur operasi",
    "hemoroidektomidilakukan": "hemoroidektomi dilakukan",
    "mengalamigejala": "mengalami gejala",
    "mengompresotot": "mengompres otot",
    "mengelolastres": "mengelola stres",
    "memberikanpengobatan": "memberikan pengobatan",
    "sendibertujuan": "sendi bertujuan",
    "menjalanifoto": "menjalani foto",
    "memberikanpengobatansesuai": "memberikan pengobatan sesuai",
    "sebelum nya": "sebelumnya",
    "setelah nya": "setelahnya",
    "di agnosis": "diagnosis",
    "diag nosis": "diagnosis",
    "ambeienseperti": "ambeien seperti",
    "pastipenyebab": "pasti penyebab",
    "diseasedankolitis": "disease dan kolitis",
    "kortikosteroidkepada": "kortikosteroid kepada",
    "pencaharyang": "pencahar yang",
    "tindakanoperasiguna": "tindakan operasi guna",
    "ambeienyang": "ambeien yang",
    "ambeientanpa": "ambeien tanpa",
    "stapled hemorrhoidopexyadalah": "Stapled hemorrhoidopexy adalah",
    "kedokter": "ke dokter",
    "ambeiendapat": "ambei dapat",
    "asam uratatau": "asam urat atau",
    "mengecekasam uratdan": "mengecek asam urat dan",
    "upayamencegah": "upaya mencegah",
    "minumobat": "minum obat",
    "tes alergidilakukan": "tes alergi dilakukan",
}

# Pola kata nempel yang sering muncul dari scraping / copy-paste.
_GLUE_PREFIXES = [
    # verba umum
    "mengalami", "menjalani", "melakukan", "menggunakan", "mengonsumsi", "mengompres",
    "mengelola", "memakai", "mencuci", "memberikan", "mendiagnosis", "memeriksakan",
    "menyebabkan", "menimbulkan", "meredakan", "mencegah", "menganjurkan",
    "disertai", "terjadi", "disebabkan", "berupa",
    # kata umum yang sering nempel
    "semua", "beberapa", "banyak", "kurang", "tanpa", "dengan", "pada", "atau", "dan",
    "obesitas", "risiko", "gejala", "pengobatan", "pencegahan", "diagnosis",
    "foto", "rontgen", "tes", "obat", "krim", "salep",
]

_SAFE_STOPWORDS = [
    "dari", "pada", "untuk", "dengan", "tanpa", "oleh", "dan", "atau", "yang",
    "jika", "bila", "agar", "karena", "sehingga", "hingga", "saat", "setelah", "sebelum",
    "seperti", "yaitu", "yakni", "antara", "lain",
]

TYPO_FIX = {
    "sebelum nya": "sebelumnya",
    "setelah nya": "setelahnya",
    "dari pada": "daripada",
    "datau": "atau",
    "pelru": "perlu",
    "konsumi": "konsumsi",
    "oba": "obat",
}

# =========================
# BASIC HELPERS
# =========================
def safe_str(x) -> str:
    if x is None:
        return ""
    try:
        if pd.isna(x):
            return ""
    except Exception:
        pass
    return str(x)


def slugify(s: str) -> str:
    s = safe_str(s).lower().strip()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-") or "untitled"


def should_drop_text(text: str) -> bool:
    t = (text or "").strip()
    if not t:
        return True
    for pat in DROP_TEXT_PATTERNS:
        if re.search(pat, t, flags=re.IGNORECASE):
            return True
    return False


# =========================
# TEXT NORMALIZATION
# =========================
def normalize_text(s: str) -> str:
    s = safe_str(s)
    if not s.strip():
        return ""

    # 1) Fix encoding / mojibake
    s = fix_text(s)

    # 2) Remove junk chars & normalize whitespace
    s = s.replace("\r", "")
    s = s.replace("\ufeff", "")
    s = s.replace("Â", "")
    s = s.replace("\u00a0", " ")
    s = re.sub(r"[ \t]+", " ", s)

    # 3) CamelCase split (kadang dari scraping)
    s = re.sub(r"([a-zà-ÿ])([A-Z])", r"\1\n\2", s)
    s = re.sub(r"([\)\.\,\:])([A-Z])", r"\1\n\2", s)

    # 4) Spasi sekitar tanda kurung
    s = re.sub(r"\)([a-zà-ÿ])", r") \1", s)
    s = re.sub(r"([a-zà-ÿ])\(", r"\1 (", s)

    # 5) Fix typo umum
    for k, v in TYPO_FIX.items():
        s = re.sub(rf"\b{re.escape(k)}\b", v, s, flags=re.IGNORECASE)

    # 6) EXACT FIX (paling aman) - jalankan sebelum aturan umum
    for k, v in EXACT_WORD_FIX.items():
        s = re.sub(rf"\b{re.escape(k)}\b", v, s, flags=re.IGNORECASE)

    # 7) Glue fix: stopword nempel -> kasih spasi
    stop_pat = "|".join(map(re.escape, _SAFE_STOPWORDS))
    s = re.sub(rf"\b({stop_pat})([a-zà-ÿ])", r"\1 \2", s, flags=re.IGNORECASE)

    # 8) Glue fix: prefix umum nempel -> kasih spasi
    pref_pat = "|".join(map(re.escape, sorted(_GLUE_PREFIXES, key=len, reverse=True)))
    s = re.sub(rf"\b({pref_pat})([a-zà-ÿ])", r"\1 \2", s, flags=re.IGNORECASE)
    
    # dan/atau nempel di tengah kata: pseudogoutdanrheumatoid -> pseudogout dan rheumatoid
    s = re.sub(r"([a-zà-ÿ]{3,})(dan|atau)([a-zà-ÿ]{3,})", r"\1 \2 \3", s, flags=re.IGNORECASE)

    # kata + "nya" kepisah: sebelum nya -> sebelumnya
    s = re.sub(r"\b(\w+)\s+nya\b", r"\1nya", s, flags=re.IGNORECASE)

    # 9) Tambahan: koma nempel
    s = re.sub(r",([a-zà-ÿ])", r", \1", s, flags=re.IGNORECASE)

    # 10) rapihin newline berlebih
    s = re.sub(r"\n{3,}", "\n\n", s).strip()
    
    # rapihin "obat-obat an" -> "obat-obatan"
    s = re.sub(r"\bobat[\-\s]*obat\s+an\b", "obat-obatan", s, flags=re.IGNORECASE)

    # rapihin "terjadi nya" / "gejala nya" -> "terjadinya" / "gejalanya"
    s = re.sub(r"\b(terjadi|gejala|diagnosis|risiko|upaya|penyebab)\s+nya\b", r"\1nya", s, flags=re.IGNORECASE)

    # rapihin pola kata nempel: "ambeienyang" -> "ambeien yang", "pastipenyebab" -> "pasti penyebab"
    s = re.sub(r"([a-zà-ÿ])([a-zà-ÿ]{2,})(yang|jika|dengan|tanpa|karena|adalah)\b", r"\1\2 \3", s, flags=re.IGNORECASE)


    return s.strip()


def split_inline_labels(text: str) -> str:
    if not text:
        return text
    return re.sub(r"\s*(Derajat\s+[IVXLC]+:)", r"\n\1", text).strip()


# =========================
# LIST HELPERS
# =========================
def merge_hanging_leadins(items: List[str]) -> List[str]:
    if not items:
        return items

    out: List[str] = []
    i = 0
    while i < len(items):
        cur = (items[i] or "").strip()
        nxt = (items[i + 1] or "").strip() if i + 1 < len(items) else ""

        if nxt and re.search(r"\b(seperti|yakni|yaitu|antara lain)\s*$", cur, re.I):
            out.append(f"{cur} {nxt}".strip())
            i += 2
            continue

        if cur:
            out.append(cur)
        i += 1

    return out


def explode_list_item(it: str) -> List[str]:
    """
    Pecah item list yang kepanjangan karena ':'.
    - Jika tail mengandung koma: pecah jadi beberapa item
    - Jika tidak ada koma: pecah jadi 2 item (head + tail) agar tidak menggumpal
    """
    it = (it or "").strip()
    if not it:
        return []

    if ":" in it:
        head, tail = it.split(":", 1)
        head = head.strip()
        tail = tail.strip()
        if not tail:
            return [head] if head else []

        if tail.count(",") >= 1 and len(tail) <= 260:
            parts = [p.strip() for p in tail.split(",") if p.strip()]
            out = [head] if head else []
            out.extend(parts)
            return out

        # tanpa koma: tetap pecah jadi 2 item biar rapi
        if head:
            return [head, tail]
        return [tail]

    return [it]


def explode_items(items: List[str]) -> List[str]:
    out: List[str] = []
    for it in items:
        out.extend(explode_list_item(it))
    return out


def merge_leadin_paragraph_into_list(blocks: List[Dict]) -> List[Dict]:
    def is_leadin(text: str) -> bool:
        t = (text or "").strip()
        if not t:
            return False
        return bool(re.search(r"(?:\:|\b(seperti|yakni|yaitu|antara lain)\b)\s*$", t, re.I))

    out: List[Dict] = []
    i = 0
    while i < len(blocks):
        cur = blocks[i]
        nxt = blocks[i + 1] if i + 1 < len(blocks) else None

        if (
            cur.get("type") == "p"
            and nxt
            and nxt.get("type") in {"ul", "ol"}
            and is_leadin(cur.get("text", ""))
            and nxt.get("items")
        ):
            lead = cur["text"].strip()
            items = list(nxt["items"])
            items[0] = f"{lead} {items[0]}".strip()
            out.append({"type": nxt["type"], "items": merge_hanging_leadins(items)})
            i += 2
            continue

        out.append(cur)
        i += 1

    return out


def finalize_blocks(blocks: List[Dict]) -> List[Dict]:
    """
    Final pass TA-safe:
    - normalize text di tiap block
    - buang paragraf CTA/noise
    - pecah list item menggumpal
    - buang block kosong
    """
    cleaned: List[Dict] = []

    for b in blocks or []:
        btype = b.get("type")

        if btype in {"h2", "h3", "p"}:
            text = normalize_text(b.get("text", ""))
            if btype == "p" and should_drop_text(text):
                continue
            if not text:
                continue
            cleaned.append({"type": btype, "text": text})
            continue

        if btype in {"ul", "ol"}:
            items = []
            for it in b.get("items", []) or []:
                it = normalize_text(it)
                if should_drop_text(it):
                    continue
                for piece in explode_list_item(it):
                    piece = normalize_text(piece)
                    if piece and not should_drop_text(piece):
                        items.append(piece)
            items = merge_hanging_leadins(items)
            if items:
                cleaned.append({"type": btype, "items": items})
            continue

        # type lain: simpan apa adanya
        cleaned.append(b)

    cleaned = merge_leadin_paragraph_into_list(cleaned)
    return cleaned


# =========================
# HEADER SPLIT
# =========================
_header_pattern = "|".join(re.escape(h.lower()) for h in HEADERS)
HEADER_RE = re.compile(rf"^({_header_pattern})\s*:?\s*$", re.IGNORECASE)


def split_by_headers(text: str) -> List[Tuple[str, str]]:
    text = normalize_text(text)
    if not text:
        return []

    cur_title = ""
    cur_lines: List[str] = []
    sections: List[Tuple[str, str]] = []

    for ln in text.split("\n"):
        if ln.strip() in {"", "Â"}:
            cur_lines.append("")
            continue

        t = ln.strip()
        m = HEADER_RE.match(t)
        if m:
            if cur_title or any(x.strip() for x in cur_lines):
                sections.append((cur_title, "\n".join(cur_lines).strip()))

            found = m.group(1)
            nice = next((h for h in HEADERS if h.lower() == found.lower()), found.title())
            if nice.lower() == "di agnosis":
                nice = "Diagnosis"

            cur_title = nice
            cur_lines = []
        else:
            cur_lines.append(t)

    if cur_title or any(x.strip() for x in cur_lines):
        sections.append((cur_title, "\n".join(cur_lines).strip()))

    return sections


# =========================
# BLOCK BUILDER
# =========================
def looks_like_subheading(ln: str) -> bool:
    if len(ln) > 60:
        return False
    if ln.endswith(":"):
        return False
    if re.search(r"[.!?]$", ln):
        return False
    if re.match(r"^(\-|\•|\*|\·)\s+", ln):
        return False
    if re.match(r"^\d+[\.\)]\s+", ln):
        return False
    if len(ln.split()) > 5:
        return False
    return True


def to_blocks(text: str) -> List[Dict]:
    text = normalize_text(text)
    if not text:
        return []

    text = split_inline_labels(text)
    lines = [x.strip() for x in text.split("\n")]

    blocks: List[Dict] = []
    buf: List[str] = []
    list_type: str | None = None

    auto_list = False
    auto_items: List[str] = []

    def is_trigger_line(ln: str) -> bool:
        if ln.endswith(":"):
            return True
        return bool(re.search(r"\b(yaitu|yakni|antara lain|seperti)\b\s*:?$", ln, re.I))

    def flush_list():
        nonlocal buf, list_type
        if not buf:
            return
        cleaned = [it.strip() for it in buf if it and it.strip() and it.strip() != "Â"]
        cleaned = explode_items(cleaned)
        cleaned = merge_hanging_leadins(cleaned)
        if cleaned and list_type:
            blocks.append({"type": list_type, "items": cleaned})
        buf = []
        list_type = None

    def flush_auto():
        nonlocal auto_list, auto_items
        cleaned = [x.strip() for x in auto_items if x and x.strip()]
        cleaned = explode_items(cleaned)  # <-- penting biar auto-list juga bisa pecah "xxx: a, b"
        cleaned = merge_hanging_leadins(cleaned)
        if cleaned:
            blocks.append({"type": "ul", "items": cleaned})
        auto_list = False
        auto_items = []

    for ln in lines:
        if not ln:
            flush_list()
            flush_auto()
            continue

        m_ul = re.match(r"^(\-|\•|\*|\·)\s+(.*)$", ln)
        m_ol = re.match(r"^(\d+)[\.\)]\s+(.*)$", ln)

        if m_ul:
            flush_auto()
            if list_type and list_type != "ul":
                flush_list()
            list_type = "ul"
            buf.append(m_ul.group(2).strip())
            continue

        if m_ol:
            flush_auto()
            if list_type and list_type != "ol":
                flush_list()
            list_type = "ol"
            buf.append(m_ol.group(2).strip())
            continue

        if auto_list:
            if is_trigger_line(ln):
                flush_auto()
                blocks.append({"type": "p", "text": ln})
                auto_list = True
                auto_items = []
                continue

            if len(ln) <= 140:
                auto_items.append(ln)
                continue
            else:
                flush_auto()

        if looks_like_subheading(ln):
            flush_list()
            flush_auto()
            blocks.append({"type": "h3", "text": ln})
            continue

        flush_list()
        flush_auto()
        blocks.append({"type": "p", "text": ln})

        if is_trigger_line(ln):
            auto_list = True
            auto_items = []

    flush_list()
    flush_auto()
    return blocks


def build_blocks_from_row(row: Dict) -> List[Dict]:
    combined = "\n\n".join([
        "Pengertian:\n" + safe_str(row.get("pengertian", "")),
        "Gejala:\n" + safe_str(row.get("gejala", "")),
        "Penyebab:\n" + safe_str(row.get("penyebab", "")),
        "Diagnosis:\n" + safe_str(row.get("diagnosis", "")),
        "Pengobatan:\n" + safe_str(row.get("pengobatan", "")),
        "Pencegahan:\n" + safe_str(row.get("pencegahan", "")),
    ])

    combined = normalize_text(combined)
    if not combined:
        return []

    sections = split_by_headers(combined)

    blocks: List[Dict] = []
    seen_sections = set()

    for title, body in sections:
        if title:
            key = title.lower()
            if key in seen_sections:
                continue
            seen_sections.add(key)
            blocks.append({"type": "h2", "text": title})

        blocks.extend(to_blocks(body))

    blocks = finalize_blocks(blocks)
    return blocks


# =========================
# MAIN
# =========================
def main():
    in_path = Path(INPUT_XLSX)
    if not in_path.exists():
        raise FileNotFoundError(f"File tidak ditemukan: {in_path.resolve()}")

    df = pd.read_excel(in_path)
    df.columns = [str(c).strip().lower() for c in df.columns]

    missing = [c for c in COLUMNS if c not in df.columns]
    if missing:
        print("WARNING: Kolom ini tidak ada di Excel:", missing)
        print("Kolom yang terdeteksi:", list(df.columns))

    results = []
    for idx, r in df.iterrows():
        row = {k: r.get(k) for k in df.columns}

        title = normalize_text(row.get("nama", "")) or f"penyakit-{idx+1}"
        slug = slugify(title) or f"penyakit-{idx+1}"

        blocks = build_blocks_from_row(row)

        results.append({
            "id": idx + 1,
            "slug": slug,
            "title": title,
            "blocks": blocks,
        })

    out_path = Path(OUTPUT_JSON)
    with out_path.open("w", encoding="utf-8") as f:
        json.dump(results, f, ensure_ascii=False, indent=2)

    print(f"DONE ✅  Total: {len(results)} penyakit")
    print(f"Output: {out_path.resolve()}")


if __name__ == "__main__":
    main()
