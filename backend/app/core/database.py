from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.core.config import settings

# For development/testing, if DATABASE_URL contains postgresql but psycopg2 is not installed,
# or for running unit tests, SQLite can be used dynamically.
db_url = settings.DATABASE_URL
# SQLAlchemy 2.0 requires postgresql+psycopg2 for postgres backend explicitly if we use it, 
# which is already in DATABASE_URL.

engine = create_engine(
    db_url,
    # Only use connect_args for sqlite database
    connect_args={"check_same_thread": False} if db_url.startswith("sqlite") else {}
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def get_db():
    """FastAPI dependency to provide a database session per request."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
