import json
import re

def clean_sentence(text):
    text = text.lower()
    text = re.sub(r"\d+", "", text)              # hapus angka
    text = re.sub(r"[^\w\s]", " ", text)         # hapus simbol
    text = re.sub(r"\s+", " ", text)              # rapikan spasi
    return text.strip()

with open("../diseases_clean.json", "r", encoding="utf-8") as f:
    data = json.load(f)

cleaned = []

for d in data:
    item = {
        "url": d["url"],
        "title": d["title"],
        "gejala": [clean_sentence(g) for g in d["gejala"] if len(g) > 10],
        "penyebab": [clean_sentence(p) for p in d["penyebab"] if len(p) > 10],
        "pencegahan": [clean_sentence(p) for p in d["pencegahan"] if len(p) > 10],
        "pengobatan": [clean_sentence(p) for p in d["pengobatan"] if len(p) > 10],
    }
    cleaned.append(item)

with open("../output/diseases_cleaned_step2.json", "w", encoding="utf-8") as f:
    json.dump(cleaned, f, ensure_ascii=False, indent=2)

print("STEP 2 CLEANING SELESAI")
