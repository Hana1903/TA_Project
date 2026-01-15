import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, precision_recall_fscore_support, confusion_matrix
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.utils import resample
import os
import numpy as np
import joblib

# ===== Util: rapikan kolom & isi =====
def _clean_dataframe(df: pd.DataFrame) -> pd.DataFrame:
    df = df.copy()
    # turunkan & trim nama kolom
    df.columns = (
        df.columns.astype(str)
        .str.strip().str.lower()
        .str.replace("\r", "", regex=False)
        .str.replace("\n", "", regex=False)
    )
    # trim isi string
    for c in df.columns:
        if df[c].dtype == object:
            df[c] = df[c].astype(str).str.strip()
    # standarkan nama kolom inti
    rename_map = {}
    for c in df.columns:
        if c.replace(" ", "") == "gejala":
            rename_map[c] = "gejala"
        if c.replace(" ", "") == "penyakit":
            rename_map[c] = "penyakit"
    df = df.rename(columns=rename_map)
    return df

def train_and_evaluate(
    data_file="dataset/penyakit.csv",
    avg_type="macro",        # "macro" atau "weighted"
    target_col="penyakit",   # ganti ke "metode" jika mau prediksi metode
    target_per_class=80,     # upsample maks per kelas
    show_confmat=True        # tampilkan / sembunyikan confusion matrix
):
    # === 1) Load & bersihkan ===
    df = pd.read_csv(
        data_file,
        sep=",",
        engine="python",
        encoding="utf-8-sig",   # aman untuk CSV yang ada BOM
        on_bad_lines="skip",
        skipinitialspace=True,
    )
    df = _clean_dataframe(df)

    if "gejala" not in df.columns:
        raise ValueError("Kolom 'gejala' tidak ditemukan di CSV.")
    if target_col not in df.columns:
        raise ValueError(f"Kolom target '{target_col}' tidak ditemukan di CSV. Kolom tersedia: {list(df.columns)}")

    print(f"[INFO] Jumlah data: {len(df)} | Jumlah kelas {target_col}: {df[target_col].nunique()}")

    # === 2) Balance per kelas (hindari groupby.apply agar kolom tidak hilang) ===
    parts = []
    rng = 42
    for label, grp in df.groupby(target_col, sort=False):
        n = max(2, min(target_per_class, len(grp)))  # minimal 2 agar stratify aman
        parts.append(resample(grp, replace=True, n_samples=n, random_state=rng))
    df_bal = pd.concat(parts, ignore_index=True)

    # pastikan kolom target & gejala tetap ada
    if (target_col not in df_bal.columns) or ("gejala" not in df_bal.columns):
        raise RuntimeError("Kolom hilang setelah balancing. Cek pipeline preprocessing.")

    # === 3) TF-IDF ===
    vectorizer = TfidfVectorizer(max_features=400, ngram_range=(1, 2))
    X_all = vectorizer.fit_transform(df_bal["gejala"])
    y_all = df_bal[target_col]

    # === 4) Split (stratify) ===
    idx = np.arange(X_all.shape[0])
    train_idx, test_idx = train_test_split(idx, test_size=0.2, random_state=42, stratify=y_all)
    X_train, X_test = X_all[train_idx], X_all[test_idx]
    y_train, y_test = y_all.iloc[train_idx], y_all.iloc[test_idx]

    # === 5) Train ===
    model = DecisionTreeClassifier(criterion="entropy", random_state=42)
    model.fit(X_train, y_train)

    # === 6) Eval — format ringkas sesuai permintaan dosen ===
    y_pred = model.predict(X_test)
    acc = accuracy_score(y_test, y_pred)
    p, r, f1, _ = precision_recall_fscore_support(y_test, y_pred, average=avg_type, zero_division=0)

    # ======= OUTPUT PERSIS SESUAI STRUKTUR YANG KAMU MAU =======
    # (1 baris judul, lalu Akurasi; di bawahnya 1 Presisi, 1 Recall, 1 F1-score)
    print("\n=== HASIL EVALUASI MODEL (Decision Tree + TF-IDF) ===")
    print(f"Akurasi  : {acc:.3f}")
    print(f"Presisi  : {p:.3f}")
    print(f"Recall   : {r:.3f}")
    print(f"F1-score : {f1:.3f}")

    if show_confmat:
        cm = confusion_matrix(y_test, y_pred, labels=sorted(y_all.unique()))
        print("\nConfusion Matrix:")
        print(cm)

    # === 7) Save ===
    joblib.dump(model, f"engine/{target_col}_decision_tree_model.pkl")
    joblib.dump(vectorizer, f"engine/{target_col}_vectorizer.pkl")
    print(f"\n[INFO] Model & vectorizer disimpan sebagai engine/{target_col}_*.pkl")

if __name__ == "__main__":
    # Output ringkas satu baris per metrik (tanpa daftar penyakit)
    train_and_evaluate(
        data_file="dataset/penyakit.csv",
        avg_type="macro",       # atau "weighted"
        target_col="penyakit",
        target_per_class=80,
        show_confmat=True       # set False kalau mau tanpa matriks kebingungan
    )
