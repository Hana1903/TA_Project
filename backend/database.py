from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# asumsi:
# - MySQL jalan di localhost:3306
# - user: root
# - password: "" (kosong)
# - nama database: medicalchat_db (yang tadi kamu buat di phpMyAdmin)

SQLALCHEMY_DATABASE_URL = "mysql+pymysql://root:@localhost/medicalchat"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    echo=False,  # bisa True kalau mau lihat query
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()
