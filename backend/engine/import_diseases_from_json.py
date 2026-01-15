import json
from pathlib import Path

from .database import SessionLocal, engine, Base
from .models import Disease

Base.metadata.create_all(bind=engine)

DATA_PATH = Path(__file__).parent / "data" / "penyakit_clean_fixed.json"

def main():
    db = SessionLocal()
    try:
        with open(DATA_PATH, encoding="utf-8") as f:
            items = json.load(f)

        for item in items:
            name = item.get("name")
            if not name:
                continue

            # cek apakah sudah ada
            existing = db.query(Disease).filter_by(name=name).first()
            if existing:
                print(f"Skip {name} (sudah ada)")
                continue

            disease = Disease(
                name=name,
                definition=item.get("definition", ""),
                causes=item.get("causes", ""),
                symptoms=item.get("symptoms", ""),
                diagnosis=item.get("diagnosis", ""),
                treatments=item.get("treatments", ""),
                prevention=item.get("prevention", ""),
                initial=name[0].upper(),
            )
            db.add(disease)
            print(f"Tambah: {name}")

        db.commit()
        print("Import selesai.")
    finally:
        db.close()

if __name__ == "__main__":
    main()
