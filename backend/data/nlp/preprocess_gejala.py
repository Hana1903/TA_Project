import json
import re
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent  # backend/data
INPUT_FILE = BASE_DIR / "diseases_clean.json"

with open(INPUT_FILE, "r", encoding="utf8") as f:
    data = json.load(f)

def preprocess(text):
    text = text.lower()
    text = re.sub(r"\d+", "", text)           # hapus angka
    text = re.sub(r"[^\w\s]", " ", text)      # hapus tanda baca
    text = re.sub(r"\s+", " ", text).strip()  # rapikan spasi
    return text

def split_gejala(text):
    parts = re.split(r",| dan | atau ", text)
    return [p.strip() for p in parts if len(p.strip()) > 3]

for d in data:
    hasil = []
    for g in d["gejala"]:
        g = preprocess(g)
        hasil.extend(split_gejala(g))
    d["gejala"] = list(set(hasil))

# simpan hasil baru
with open("../output/gejala_preprocessed.json", "w", encoding="utf8") as f:
    json.dump(data, f, indent=2)

print("Preprocessing gejala selesai")
