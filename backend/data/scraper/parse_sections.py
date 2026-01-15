import re
from bs4 import BeautifulSoup
from urllib.parse import urlparse

SECTION_SLUGS = {"gejala", "penyebab", "diagnosis", "pengobatan", "pencegahan"}

def get_section_from_url(url: str) -> str | None:
    """
    Contoh:
    - https://www.alodokter.com/alergi          -> None (anggap pengertian/umum)
    - https://www.alodokter.com/alergi/gejala  -> 'gejala'
    - https://www.alodokter.com/asma/penyebab  -> 'penyebab'
    """
    path = urlparse(url).path.strip("/")           # 'alergi/gejala'
    parts = path.split("/")                        # ['alergi', 'gejala']

    if len(parts) >= 2 and parts[1] in SECTION_SLUGS:
        return parts[1]                            # 'gejala', 'penyebab', dst

    return None

SECTION_KEYS = {
    "pengertian": ["pengertian", "definisi", "apa itu"],
    "gejala": ["gejala", "tanda", "ciri"],
    "penyebab": ["penyebab", "faktor risiko", "faktor resiko"],
    "diagnosis": ["diagnosis", "pemeriksaan", "cara diagnosis"],
    "pencegahan": ["pencegahan", "cara mencegah", "mencegah"],
    "pengobatan": ["pengobatan", "penanganan", "terapi", "cara mengobati"],
}

def _norm(s: str) -> str:
    return re.sub(r"\s+", " ", (s or "").strip()).lower()

# def extract_title(soup: BeautifulSoup) -> str:
#     h1 = soup.find("h1")
#     return h1.get_text(" ", strip=True) if h1 else ""

def extract_title(soup: BeautifulSoup) -> str:
    # 1) coba h1
    h1 = soup.find("h1")
    if h1:
        t = h1.get_text(" ", strip=True)
        if t:
            return t

    # 2) fallback: og:title
    og = soup.find("meta", property="og:title")
    if og and og.get("content"):
        return og["content"].strip()

    # 3) fallback: <title>
    if soup.title and soup.title.get_text(strip=True):
        return soup.title.get_text(" ", strip=True)

    return ""

def find_headings(main) -> dict:
    found = {}
    best_score = {}

    headings = main.find_all(["h1", "h2", "h3", "h4"])
    for h in headings:
        t = _norm(h.get_text(" ", strip=True))
        if not t:
            continue

        for sec, keys in SECTION_KEYS.items():
            score = 0
            for k in keys:
                if k in t:
                    # lebih tinggi kalau match lebih spesifik / lebih panjang
                    score = max(score, len(k))
            if score > 0:
                # ambil heading dengan score terbaik untuk section tsb
                if sec not in best_score or score > best_score[sec]:
                    best_score[sec] = score
                    found[sec] = h

    return found

def extract_after_heading(heading_tag):
    paragraphs, items = [], []

    for sib in heading_tag.next_siblings:
        if getattr(sib, "name", None) in ["h2", "h3", "h4"]:
            break

        if getattr(sib, "name", None) == "p":
            txt = sib.get_text(" ", strip=True)
            if txt:
                paragraphs.append(txt)

        elif getattr(sib, "name", None) in ["ul", "ol"]:
            for li in sib.find_all("li"):
                t = li.get_text(" ", strip=True)
                if t:
                    items.append(t)

    return {"paragraphs": paragraphs, "items": items}

def parse_single_page(html: str) -> dict:
    soup = BeautifulSoup(html, "lxml")
    main = soup.select_one("article") or soup.select_one("main") or soup

    title = extract_title(soup)
    headings = find_headings(main)
    # fallback kalau headings kosong: cari di seluruh soup
    if not headings:
        headings = find_headings(soup)

    # siapkan struktur section kosong
    sections = {k: {"paragraphs": [], "items": []} for k in SECTION_KEYS.keys()}

    # isi berdasarkan heading (h1–h4) yang berhasil ditemukan
    for sec, htag in headings.items():
        sections[sec] = extract_after_heading(htag)

    # 🔹 FALLBACK 1: kalau PENGERTIAN masih kosong -> ambil 2–3 paragraf pertama
    if not sections["pengertian"]["paragraphs"]:
        intro_paragraphs = []
        for p in main.find_all("p"):
            txt = p.get_text(" ", strip=True)
            if not txt:
                continue
            intro_paragraphs.append(txt)
            if len(intro_paragraphs) >= 3:
                break

        if intro_paragraphs:
            sections["pengertian"]["paragraphs"] = intro_paragraphs

    # 🔹 FALLBACK 2: kalau DIAGNOSIS masih kosong -> cari teks yang mengandung "diagnosis"
    if not sections["diagnosis"]["paragraphs"] and not sections["diagnosis"]["items"]:
        # cari tag yang teksnya mengandung kata kunci diagnosis
        for tag in main.find_all(["h1", "h2", "h3", "h4", "p", "strong", "b", "span"]):
            t = _norm(tag.get_text(" ", strip=True))
            if not t:
                continue

            # pakai SECTION_KEYS["diagnosis"] yang sudah kamu definisikan
            if any(k in t for k in SECTION_KEYS["diagnosis"]):
                extra = extract_after_heading(tag)
                if extra["paragraphs"] or extra["items"]:
                    sections["diagnosis"] = extra
                break

    return {"title": title, "sections": sections}

def parse_alodokter(html: str, url: str) -> dict:
    # 1) Tentukan dulu: ini halaman umum (tanpa slug) atau halaman khusus (/gejala, /penyebab, dst)?
    section = get_section_from_url(url)  # gejala / penyebab / diagnosis / pengobatan / pencegahan / None

    # 🔹 Kalau TIDAK ada slug section → pakai parser umum berbasis heading
    #    Contoh URL:
    #    - https://www.alodokter.com/acrophobia
    #    - https://www.alodokter.com/asma
    #    - https://www.alodokter.com/anemia
    #    - https://www.alodokter.com/alergi-dingin
    if section is None:
        # parse_single_page sudah kamu definisikan di file yang sama,
        # dan hasilnya {"title": ..., "sections": {...}}
        return parse_single_page(html)

    # 🔹 Kalau ADA slug section → ini halaman khusus (…/alergi/gejala, …/alergi/penyebab, dst)
    soup = BeautifulSoup(html, "html.parser")
    title = extract_title(soup)

    sections = {
        "pengertian": {"paragraphs": [], "items": []},
        "gejala": {"paragraphs": [], "items": []},
        "penyebab": {"paragraphs": [], "items": []},
        "diagnosis": {"paragraphs": [], "items": []},
        "pengobatan": {"paragraphs": [], "items": []},
        "pencegahan": {"paragraphs": [], "items": []},
    }

    article = soup.find("article") or soup.find("div", class_="article-content") or soup

    paragraphs = [p.get_text(" ", strip=True) for p in article.find_all("p")]
    items = [li.get_text(" ", strip=True) for li in article.find_all("li")]

    # Misal section = "gejala" atau "penyebab", dst → isi hanya section itu
    sections[section]["paragraphs"] = paragraphs
    sections[section]["items"] = items

    return {"title": title, "sections": sections}

