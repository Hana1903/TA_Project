from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager
from selenium.webdriver.common.by import By
import json
import time

driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()))
driver.get("https://www.alodokter.com/penyakit-a-z")

time.sleep(5)

links = set()

# scroll supaya semua penyakit dimuat
for _ in range(10):
    driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
    time.sleep(2)

a_tags = driver.find_elements(By.TAG_NAME, "a")

for a in a_tags:
    href = a.get_attribute("href")
    if href and href.startswith("https://www.alodokter.com/"):
        # buang halaman non penyakit
        if any(x in href for x in [
            "dokter", "tanya", "login", "shop", "artikel",
            "kategori", "penyakit-a-z", "tentang", "kebijakan"
        ]):
            continue

        # link penyakit biasanya hanya satu segmen
        if href.count("/") == 3:
            links.add(href)

driver.quit()

links = list(links)

with open("../data_raw/urls/alodokter/all.json", "w", encoding="utf8") as f:
    json.dump(links, f, indent=2)

print("TOTAL URL:", len(links))
