from sqlalchemy import Column, Integer, String, Text
from .database import Base

class Disease(Base):
    __tablename__ = "diseases"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False, index=True)
    definition = Column(Text)
    causes = Column(Text)
    symptoms = Column(Text)
    diagnosis = Column(Text)
    treatments = Column(Text)
    prevention = Column(Text)
    initial = Column(String(1), index=True)
