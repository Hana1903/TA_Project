import requests, json
from bs4 import BeautifulSoup

BASE = "https://www.halodoc.com/kesehatan"

r = requests.get(BASE)
soup = BeautifulSoup(r.text, "lxml")

urls = []

for a in soup.select("a"):
    href = a.get("href")
    if href and "/kesehatan/" in href:
        urls.append("https://www.halodoc.com" + href)

urls = list(set(urls))

with open("../data_raw/urls/halodoc/all.json", "w", encoding="utf8") as f:
    json.dump(urls, f, indent=2)

print("Total Halodoc URLs:", len(urls))
