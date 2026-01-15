import re

def clean_text(text: str) -> str:
    """Membersihkan input dari karakter aneh & ubah ke lowercase."""
    text = text.lower()
    text = re.sub(r"[^a-zA-Z0-9\s]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text

def extract_symptoms(text: str, known_symptoms: list[str]) -> list[str]:
    """
    Cari gejala yang ada di teks berdasarkan daftar gejala yang sudah ada di dataset.
    """
    text = clean_text(text)
    found = [g for g in known_symptoms if g.lower() in text]
    return list(set(found))
