import re
import joblib
import pandas as pd
from typing import List, Tuple
from collections import Counter

from rapidfuzz import fuzz

# --- NLP Cleaning (dipakai untuk intent, bukan untuk gejala dataset) ---
from engine.nlp_utils import clean_text

def normalize_disease_key(name: str) -> str:
    # untuk samain "Blefaritis", "blefaritis ", dsb → "blefaritis"
    return re.sub(r"\s+", " ", name.strip().lower())

# --- Rule-based knowledge (penyebab, pencegahan, pengobatan) ---
try:
    # pastikan folder engine/ dan engine/rules/ ada file __init__.py ya
    from rules.rules_penyebab import rules_penyebab as RULES_CAUSE
    from rules.rules_pencegahan import rules_pencegahan as RULES_PREV
    from rules.rules_pengobatan import rules_pengobatan as RULES_TREAT

    print("[DEBUG] RULES_CAUSE loaded, contoh keys:", list(RULES_CAUSE.keys())[:5])
except Exception as e:
    print("[ERROR] Gagal load rules:", e)
    RULES_CAUSE, RULES_PREV, RULES_TREAT = {}, {}, {}
    

# versi normalized dari rules (key sudah di-lower & di-strip)
RULES_CAUSE_NORM = {normalize_disease_key(k): v for k, v in RULES_CAUSE.items()}
RULES_PREV_NORM  = {normalize_disease_key(k): v for k, v in RULES_PREV.items()}
RULES_TREAT_NORM = {normalize_disease_key(k): v for k, v in RULES_TREAT.items()}


# --- Load model & vectorizer (fallback ML) ---
MODEL_PATH = "engine/decision_tree_model.pkl"
VECT_PATH  = "engine/vectorizer.pkl"

model = joblib.load(MODEL_PATH)
vectorizer = joblib.load(VECT_PATH)

# --- Load daftar gejala dari dataset utama ---
DATASET_PATH = "dataset/penyakit.csv"


def normalize_text(s: str) -> str:
    """Normalisasi ringan: lowercase + strip + rapikan spasi."""
    return re.sub(r"\s+", " ", s.strip().lower())


def load_known_symptoms() -> List[str]:
    """
    Ambil daftar gejala unik dari dataset/penyakit.csv.
    Ini yang jadi sumber kebenaran gejala untuk deteksi otomatis.
    """
    df = pd.read_csv(DATASET_PATH)
    if "gejala" not in df.columns:
        raise ValueError("Kolom 'gejala' tidak ditemukan di dataset/penyakit.csv")
    symptoms = set()
    for g in df["gejala"].astype(str).tolist():
        g_clean = normalize_text(g)
        if g_clean:
            symptoms.add(g_clean)
    return sorted(list(symptoms))


KNOWN_SYMPTOMS = load_known_symptoms()


def build_symptom_index():
    """
    Mapping: gejala_norm -> set(penyakit), basis voting diagnosis.
    """
    df = pd.read_csv(DATASET_PATH)
    if not {"gejala", "penyakit"}.issubset(df.columns):
        raise ValueError("Dataset harus punya kolom 'gejala' dan 'penyakit'")
    idx = {}
    for g, p in zip(df["gejala"].astype(str), df["penyakit"].astype(str)):
        g_clean = normalize_text(g)
        if not g_clean:
            continue
        idx.setdefault(g_clean, set()).add(p.strip())
    return idx


SYMPTOM2DISEASE = build_symptom_index()


def vote_disease_from_detected(detected: List[str]) -> Tuple[str | None, Counter]:
    """
    Voting penyakit berdasarkan gejala yang berhasil dideteksi.
    """
    counter = Counter()
    for g in detected:
        for p in SYMPTOM2DISEASE.get(g, []):
            counter[p] += 1

    if not counter:
        return None, counter

    top_p, _ = counter.most_common(1)[0]
    return top_p, counter


# ======================================================
# NLP Utility: salam & intent
# ======================================================

SALAM_RESPONSES = {
    "assalamualaikum": "Waalaikumsalam 🙏 Selamat Datang di MedicalChat! Silakan ceritakan gejala yang kamu rasakan 😊.",
    "halo": "Halo juga 👋 Selamat Datang di MedicalChat! Ceritakan gejala yang kamu rasakan ya.",
    "hallo": "Hallo juga 👋 Selamat Datang di MedicalChat!. Ada keluhan apa kamu hari ini?",
    "hai": "Hai juga! 😊 Selamat Datang di MedicalChat!. Kami siap membantu konsultasi awal kamu.",
    "hi": "Hi juga! 👋 Selamat Datang di MedicalChat!. Silakan ceritakan gejala yang kamu alami.",
    "selamat pagi": "Selamat pagi 🌞 Selamat Datang di MedicalChat!. Bagaimana kondisi kamu hari ini?",
    "selamat siang": "Selamat siang ☀️ Selamat Datang di MedicalChat!. Ada keluhan yang ingin dikonsultasikan?",
    "selamat sore": "Selamat sore 🌇 Selamat Datang di MedicalChat!. Kami siap membantu kamu berkonsultasi.",
    "selamat malam": "Selamat malam 🌙 Selamat Datang di MedicalChat!. Bagaimana kondisi kamu malam ini?",
}

def handle_greeting(text: str) -> str | None:
    """
    Mendeteksi sapaan sebagai kata/kalimat utuh,
    supaya 'hi' tidak match di 'hilang', dll.
    """
    t = text.lower()

    for s, resp in SALAM_RESPONSES.items():
        # contoh pattern: \bhi\b, \bselamat pagi\b
        pattern = r"\b" + re.escape(s) + r"\b"
        if re.search(pattern, t):
            return resp

    return None


# ======================================================
#  DETEKSI GEJALA – versi aman (pakai CSV sebagai sumber)
# ======================================================

def detect_symptoms_in_text(text: str, vocab: List[str]) -> List[str]:
    """
    Deteksi gejala dengan pendekatan sederhana & aman:
    - Normalisasi input user.
    - Cek apakah kalimat gejala (dari CSV) muncul sebagai substring.
    - Tidak lagi pakai `part in g` yang bikin kata tunggal seperti "sendi"
      menarik semua gejala yang ada kata "sendi".
    - Fuzzy hanya sebagai cadangan kecil, bukan sumber utama over-detect.
    """
    t = normalize_text(text)

    detected: set[str] = set()

    for g in vocab:
        # 1) Exact-ish substring: gejala lengkap ada di input user
        if g in t:
            detected.add(g)
            continue

        # 2) (opsional) fuzzy cadangan jika user ngetik beda dikit
        # tapi tetap pakai threshold tinggi & hanya kalau gejala cukup panjang
        if len(g.split()) >= 3:
            ratio_val = fuzz.partial_ratio(g, t)
            if ratio_val >= 90:
                detected.add(g)

    return sorted(detected)


def predict_topk(text: str, k: int = 3) -> List[Tuple[str, float]]:
    """
    Prediksi top-k penyakit beserta probabilitasnya dari model ML.
    Dipakai hanya sebagai fallback kalau voting dari dataset tidak yakin.
    """
    X_vec = vectorizer.transform([clean_text(text)])
    if hasattr(model, "predict_proba"):
        proba = model.predict_proba(X_vec)[0]
        classes = model.classes_
        ranked = sorted(zip(classes, proba), key=lambda x: x[1], reverse=True)
        return ranked[:k]
    pred = model.predict(X_vec)[0]
    return [(pred, 1.0)]

def diagnose_from_symptom_list(symptoms_raw: List[str]) -> str:
    """
    Diagnosa khusus untuk input berupa LIST gejala yang sudah dipilih user
    dari frontend (tree). Di sini kita TIDAK mendeteksi ulang dari kalimat,
    tapi langsung pakai daftar gejala tersebut.
    """
    global last_disease

    detected_norm: list[str] = []

    for s in symptoms_raw:
        s_norm = normalize_text(s)
        if not s_norm:
            continue

        # kalau gejala persis ada di index dataset, pakai langsung
        if s_norm in SYMPTOM2DISEASE:
            detected_norm.append(s_norm)
            continue

        # (opsional) fuzzy match kalau beda dikit dengan gejala di dataset
        best_match = None
        best_score = 0
        for g in KNOWN_SYMPTOMS:
            sc = fuzz.ratio(s_norm, g)
            if sc > best_score:
                best_score = sc
                best_match = g
        if best_match and best_score >= 90:
            detected_norm.append(best_match)

    # buang duplikat & urutkan
    detected_norm = sorted(set(detected_norm))

    if not detected_norm:
        return (
            "😕 Maaf, saya belum mengenali gejala dari pilihan tersebut di database. "
            "Coba tambahkan atau ubah gejala yang dipilih ya."
        )

    voted_disease, vote_counter = vote_disease_from_detected(detected_norm)

    print(f"[DEBUG] (TREE) Gejala dari frontend: {detected_norm}")
    print(f"[INFO]  (TREE) Voting dataset: {dict(vote_counter)} -> {voted_disease}")

    if not voted_disease:
        return (
            "😕 Maaf, saya belum yakin dengan kemungkinan penyakit dari kombinasi gejala ini. "
            "Silakan konsultasi langsung dengan dokter untuk evaluasi lebih lanjut ya."
        )

    last_disease = voted_disease
    gejala_list = "\n".join([f"- {g.capitalize()}" for g in detected_norm])

    # Format kartu seperti contoh kamu (tanpa duplikat gejala)
    if len(detected_norm) < 2:
        return (
            "🧾 Hasil Analisis Gejala Anda (Masih Terbatas)\n\n"
            f"Gejala yang terdeteksi:\n{gejala_list}\n\n"
            f"Kesimpulan awal: kemungkinan mengarah ke {voted_disease}.\n\n"
            "Namun baru ada satu gejala yang dikenali. Tambahkan gejala lain "
            "untuk hasil yang lebih akurat ya. 😊"
        )

    return (
        "🧾 Hasil Analisis Gejala Anda\n\n"
        f"Gejala yang terdeteksi:\n{gejala_list}\n\n"
        f" Kemungkinan penyakit: 🧬 {voted_disease}\n\n"
        "Ingin tahu ⚙️ penyebab, 💉 pencegahan, atau 💊 pengobatannya?"
    )

# ======================================================
# Chatbot Engine
# ======================================================

last_disease: str | None = None

def chatbot_response(user_input: str) -> str:
    global last_disease

    text_clean = clean_text(user_input)

    # (1) Tangani salam
    greet_resp = handle_greeting(user_input)
    if greet_resp:
        return greet_resp

    # (2) Intent: penyebab / pencegahan / pengobatan (pakai rules_xxx)
    intents = [
        ("penyebab", RULES_CAUSE_NORM),
        ("pencegahan", RULES_PREV_NORM),
        ("pengobatan", RULES_TREAT_NORM),
    ]
    intent_emoji = {
        "penyebab": "⚙️",
        "pencegahan": "💉",
        "pengobatan": "💊",
    }

    for label, ruleset in intents:
        if label in text_clean:
            if last_disease:
                key = normalize_disease_key(last_disease)
                data = ruleset.get(key)

                if data:
                    if isinstance(data, list):
                        data = "• " + "\n• ".join(data)

                    emoji = intent_emoji.get(label, "🩺")
                    # pakai last_disease biar sama dengan yang user lihat di kartu
                    return f"{emoji} Berikut {label} dari {last_disease}:\n{data}"

                emoji = intent_emoji.get(label, "🩺")
                return f"{emoji} Maaf, data {label} untuk {last_disease} belum tersedia."
            return f"Sebutkan penyakitnya dulu ya, agar saya bisa menampilkan {label}-nya."


    # (3) Deteksi gejala berbasis dataset CSV
    detected = detect_symptoms_in_text(user_input, KNOWN_SYMPTOMS)

    if not detected:
        print(f"[INFO] Tidak ada gejala yang terdeteksi dari input: '{user_input}'")
        return (
            "😕 Maaf, saya belum mengenali gejala tersebut. "
            "Coba gunakan kata lain atau sebutkan gejala yang lebih spesifik ya."
        )

    # (3.5) Voting diagnosis dari gejala yang terdeteksi
    voted_disease, vote_counter = vote_disease_from_detected(detected)

    print(f"[DEBUG] Gejala terdeteksi: {detected}")
    print(f"[INFO] Voting dataset: {dict(vote_counter)} -> {voted_disease}")

    if voted_disease:
        last_disease = voted_disease
        gejala_list = "\n".join([f"- {g.capitalize()}" for g in detected])

        if len(detected) < 2:
            return (
                f"🩺 **Hasil Analisis Gejala Anda (Masih Terbatas)**\n\n"
                f"**Gejala yang terdeteksi:**\n{gejala_list}\n\n"
                f"**Kemungkinan penyakit:** 🧬 **{voted_disease}**\n\n"
                "Namun, saya baru mengenali **satu gejala saja**. "
                "Coba tambahkan gejala lain yang kamu rasakan agar hasilnya lebih akurat, ya. 😊"
            )

        # ⬇️ Di sini teksnya diganti ke versi ber-emoji
        return (
            f"🩺 **Hasil Analisis Gejala Anda**\n\n"
            f"**Gejala yang terdeteksi:**\n{gejala_list}\n\n"
            f"**Kemungkinan penyakit:** 🧬 **{voted_disease}**\n\n"
            f"Ingin tahu ⚙️ penyebab, 💉 pencegahan, atau 💊 pengobatannya?"
        )

    # (4) Fallback ke model ML kalau voting gagal (harusnya jarang)
    top3 = predict_topk(user_input, k=3)
    primary = top3[0][0]
    last_disease = primary

    print(f"[INFO] Input bersih       : {text_clean}")
    print(f"[INFO] Gejala terdeteksi  : {detected}")
    print(f"[INFO] Prediksi utama ML  : {primary}")
    print(f"[INFO] Top-3 alternatif   : {top3}")

    return (
        f"🔎 Berdasarkan gejala {', '.join(detected) if detected else 'yang Anda sebutkan'}, "
        f"kemungkinan Anda mengalami **{primary}**.\n"
        f"Ingin tahu ⚙️ penyebab, 💉 pencegahan, atau 💊 pengobatannya?"
    )

# ======================================================
# CLI Demo
# ======================================================

if __name__ == "__main__":
    print("=== MedicalChat: Chatbot Diagnosa Penyakit ===")
    print("Ketik 'exit' untuk keluar.\n")

    while True:
        try:
            user = input("Anda: ").strip()
        except (EOFError, KeyboardInterrupt):
            print("\nChatbot: Terima kasih! Semoga lekas sembuh 😊")
            break

        if user.lower() in {"exit", "keluar", "quit"}:
            print("Chatbot: Terima kasih! Semoga lekas sembuh 😊")
            break

        resp = chatbot_response(user)
        print(f"Chatbot: {resp}\n")
