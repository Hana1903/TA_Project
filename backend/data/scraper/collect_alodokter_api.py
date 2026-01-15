import requests, json

BASE = "https://www.alodokter.com/api/search"

HEADERS = {
    "User-Agent": "Mozilla/5.0",
    "Accept": "application/json"
}

all_urls = []
page = 1

while True:
    params = {
        "page": page,
        "type": "disease"
    }

    r = requests.get(BASE, headers=HEADERS, params=params)

    if r.status_code != 200:
        print("Stop at page", page, "status:", r.status_code)
        break

    try:
        data = r.json()
    except:
        print("Not JSON on page", page)
        break

    items = data.get("data", [])
    if not items:
        break

    for d in items:
        all_urls.append("https://www.alodokter.com" + d["url"])

    print("Page", page, ":", len(items))
    page += 1

with open("../data_raw/urls/alodokter/all.json", "w", encoding="utf8") as f:
    json.dump(all_urls, f, indent=2)

print("TOTAL:", len(all_urls))
