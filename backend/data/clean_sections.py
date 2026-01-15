import json
import re

data = json.load(open("diseases_raw_sections.json", encoding="utf8"))

def clean(items):
    hasil = []
    for t in items:
        t = t.lower()

        # buang kalimat pembuka & noise
        if any(x in t for x in [
            "berikut", "beberapa", "umumnya",
            "klik", "chat", "halodoc"
        ]):
            continue

        # buang dokter
        if re.search(r"\bdr\.?\b|\bsp\.", t):
            continue

        # pecah kalimat panjang
        for part in re.split(r"[.;]", t):
            part = part.strip()
            if len(part.split()) >= 2:
                hasil.append(part)

    return list(dict.fromkeys(hasil))

final = []

for d in data:
    final.append({
        "url": d["url"],
        "gejala": clean(d["gejala"]),
        "penyebab": clean(d["penyebab"]),
        "pencegahan": clean(d["pencegahan"]),
        "pengobatan": clean(d["pengobatan"]),
    })

json.dump(final, open("diseases_final.json", "w", encoding="utf8"), indent=2)
print("STEP 3 selesai")
print("✔ Pembersihan teks selesai")