# from fastapi import FastAPI
# from fastapi.middleware.cors import CORSMiddleware
# from app.database import Base, engine
# from app.routers import user

# Base.metadata.create_all(bind=engine)

# app = FastAPI()

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:5173"],
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# app.include_router(user.router)

# @app.get("/")
# def root():
#     return {"message": "Backend hidup 🤍"}


from fastapi import FastAPI, Depends, Query, HTTPException, Path
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from pydantic import BaseModel
from .engine.ml_diagnoser import diagnose_from_symptoms

from .database import SessionLocal, engine, Base
from .models import Disease
from .utils_text import normalize_text, extract_points_by_mode

# NOTE: untuk production biasanya ini tidak dipanggil tiap start,
# tapi untuk TA/dev masih boleh. Kalau bikin startup lama, komentari.
Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def serialize_disease(d: Disease):
    return {
        "id": d.id,
        "name": normalize_text(d.name),
        "initial": d.initial,

        # Pengertian tetap paragraf
        "definition": normalize_text(d.definition),

        # Bagian lain jadi poin
        "causes_points": extract_points_by_mode(d.causes, "cause"),
        "symptoms_points": extract_points_by_mode(d.symptoms, "symptom"),
        "diagnosis_points": extract_points_by_mode(d.diagnosis, "diagnosis"),
        "treatments_points": extract_points_by_mode(d.treatments, "treatment"),
        "prevention_points": extract_points_by_mode(d.prevention, "prevention"),
    }

@app.get("/")
def root():
    return {"status": "ok", "message": "MedicalChat API running"}

# ✅ LIST (ringan untuk halaman daftar)
@app.get("/diseases")
def list_diseases(
    search: str | None = None,
    initial: str | None = None,
    limit: int = Query(50, ge=1, le=200),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db),
):
    q = db.query(Disease.id, Disease.name, Disease.definition, Disease.initial)

    if search:
        q = q.filter(Disease.name.ilike(f"%{search}%"))
    if initial:
        q = q.filter(Disease.initial == initial.upper())

    rows = q.offset(offset).limit(limit).all()

    result = []
    for (id_, name, definition, initial_) in rows:
        raw = definition or ""
        raw_short = raw[:500]  # potong dulu biar cepat
        defn = normalize_text(raw_short)
        short = defn[:220] + ("..." if len(defn) > 220 else "")

        result.append({
            "id": id_,
            "name": normalize_text(name),
            "definition": short,
            "initial": initial_,
        })

    return result

# ✅ DETAIL (lengkap untuk halaman detail)
@app.get("/diseases/{disease_id}")
def get_disease(
    disease_id: int = Path(..., ge=1),
    db: Session = Depends(get_db),
):
    disease = db.query(Disease).filter(Disease.id == disease_id).first()
    if not disease:
        raise HTTPException(status_code=404, detail="Disease not found")

    return serialize_disease(disease)

class ChatRequest(BaseModel):
    message: str

@app.post("/chat")
def chat(req: ChatRequest):
    return diagnose_from_symptoms(req.message)