import re
from typing import List, Any

def normalize_text(s: str | None) -> str:
    if not s:
        return ""
    s = str(s)
    # perbaikan karakter "mojibake" umum
    s = s.replace("Â", " ").replace("â", "-").replace("\u00a0", " ")
    # beri spasi setelah tanda baca bila menempel ke huruf/angka
    s = re.sub(r'([.,!?;:])([A-Za-zÀ-ÖØ-öø-ÿ0-9])', r'\1 \2', s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def split_sentences(text: str) -> List[str]:
    t = normalize_text(text)
    if not t:
        return []
    parts = re.split(r"(?<=[.!?])\s+", t)
    out: List[str] = []
    for p in parts:
        p = normalize_text(p)
        if p:
            out.append(p)
    return out


# kata kerja aksi umum untuk pencegahan (cek kata pertama)
ACTION_WORDS = (
    "hindari", "batasi", "kurangi", "perbanyak", "cukupi",
    "lakukan", "jaga", "kontrol", "periksa", "rutin",
    "minum", "konsumsi", "gunakan", "hentikan", "jangan",
    "disarankan", "dianjurkan", "sebaiknya"
)

_BULLET_SPLIT_RE = re.compile(
    r"(?:\r?\n)+|(?:^\s*[-•*]\s+)|(?:\s+[-•*]\s+)|(?:\s*\d+[.)]\s+)",
    flags=re.MULTILINE
)

def ensure_points(value: Any) -> List[str]:
    """
    Normalisasi field points agar selalu List[str].
    Menerima: None, string (dengan newline/bullet/penomoran), atau list.
    """
    if value is None:
        return []

    # kalau sudah list/tuple/set -> flatten jadi list string
    if isinstance(value, (list, tuple, set)):
        out: List[str] = []
        for item in value:
            s = normalize_text(item if item is not None else "")
            if s:
                out.append(s)
        return out

    # selain itu treat sebagai string
    t = normalize_text(str(value))
    if not t:
        return []

    # pecah berdasarkan newline / bullet / numbering, fallback ke kalimat
    chunks = [normalize_text(x) for x in _BULLET_SPLIT_RE.split(t) if normalize_text(x)]
    if len(chunks) >= 2:
        return chunks

    # fallback: pecah per kalimat
    return split_sentences(t)


def extract_points_by_mode(text: str | None, mode: str) -> List[str]:
    """
    mode:
    - cause
    - symptom
    - diagnosis
    - treatment
    - prevention
    """
    t = normalize_text(text)
    if not t:
        return []

    sentences = split_sentences(t)
    points: List[str] = []

    for s in sentences:
        low = s.lower()
        first_word = low.split(" ", 1)[0] if low else ""

        # === PENYEBAB ===
        if mode == "cause":
            if any(k in low for k in ("karena", "disebabkan", "faktor", "akibat")):
                points.append(s)

        # === GEJALA ===
        elif mode == "symptom":
            if any(k in low for k in ("gejala", "ditandai", "ditandai dengan", "mengalami", "muncul")):
                points.append(s)

        # === DIAGNOSIS ===
        elif mode == "diagnosis":
            if any(k in low for k in ("pemeriksaan", "tes", "diagnosis", "dokter", "dilakukan")):
                points.append(s)

        # === PENGOBATAN ===
        elif mode == "treatment":
            if any(k in low for k in ("obat", "terapi", "pengobatan", "diberikan", "menggunakan")):
                points.append(s)

        # === PENCEGAHAN ===
        elif mode == "prevention":
            # FIX: startswith tuple ini salah konteks untuk "kata pertama"
            if first_word in ACTION_WORDS:
                points.append(s)

    # fallback: kalau kosong, jadikan chunk pendek
    if not points:
        max_len = 160
        buf = ""
        for s in sentences:
            if not buf:
                buf = s
            elif len(buf) + 1 + len(s) <= max_len:
                buf = f"{buf} {s}"
            else:
                points.append(buf)
                buf = s
        if buf:
            points.append(buf)

    # rapikan & kapitalisasi
    final: List[str] = []
    for p in points:
        p = normalize_text(p).rstrip(".")
        if p:
            p = p[0].upper() + p[1:]
        final.append(p)

    return final
