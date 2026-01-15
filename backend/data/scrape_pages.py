import json
import requests

urls = json.load(open("seed_urls.json", encoding="utf8"))
pages = []

for u in urls:
    r = requests.get(u, timeout=15)
    pages.append({
        "url": u,
        "html": r.text
    })

json.dump(pages, open("raw_pages.json", "w", encoding="utf8"), indent=2)
print("STEP 1 selesai")
print("✔ Scrape halaman selesai")