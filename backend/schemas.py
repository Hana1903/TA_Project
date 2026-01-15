from pydantic import BaseModel

class DiseaseBase(BaseModel):
    name: str
    definition: str | None = None
    causes: str | None = None
    symptoms: str | None = None
    diagnosis: str | None = None
    treatments: str | None = None
    prevention: str | None = None
    initial: str | None = None

class DiseaseOut(DiseaseBase):
    id: int

    class Config:
        orm_mode = True
        
