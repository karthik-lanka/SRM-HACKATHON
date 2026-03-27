import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from dotenv import load_dotenv

load_dotenv()

# PostgreSQL requires robust setup. We handle both URL strings gracefully.
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./sql_app.db")

# If testing locally on SQLite, we need connect_args to avoid thread errors.
# If connecting to an actual Production Postgres string (postgresql://...), no args needed.
connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}

engine = create_engine(
    DATABASE_URL, 
    connect_args=connect_args
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# DB Dependency for FastAPI routers
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
