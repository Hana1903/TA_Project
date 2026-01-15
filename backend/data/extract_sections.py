import json
from bs4 import BeautifulSoup

pages = json.load(open("raw_pages.json", encoding="utf8"))

def extract_section(soup, title):
    h = soup.find(lambda t: t.name in ["h2","h3"] and title in t.text.lower())
    if not h:
        return []

    texts = []
    for sib in h.find_next_siblings():
        if sib.name in ["h2","h3"]:
            break
        txt = sib.get_text(" ", strip=True)
        if txt:
            texts.append(txt)

    return texts

data = []

for p in pages:
    soup = BeautifulSoup(p["html"], "lxml")

    data.append({
        "url": p["url"],
        "gejala": extract_section(soup, "gejala"),
        "penyebab": extract_section(soup, "penyebab"),
        "pencegahan": extract_section(soup, "pencegahan"),
        "pengobatan": extract_section(soup, "pengobatan"),
    })

json.dump(data, open("diseases_raw_sections.json", "w", encoding="utf8"), indent=2)
print("STEP 2 selesai")
