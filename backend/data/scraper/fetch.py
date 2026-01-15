import time
import requests

def fetch_html(url: str, timeout: int = 30, sleep_sec: float = 1.0) -> str:
    headers = {"User-Agent": "Mozilla/5.0 (TA-Scraper/1.0)"}
    r = requests.get(url, headers=headers, timeout=timeout)
    r.raise_for_status()
    time.sleep(sleep_sec)
    return r.text
