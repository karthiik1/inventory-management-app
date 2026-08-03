"""
Database connection setup using SQLAlchemy.

Reads the MySQL connection string from the .env file and creates:
  - engine: the core interface to the database
  - SessionLocal: a factory that produces DB session objects
  - Base: the declarative base our ORM models inherit from
"""

import os

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

# Load environment variables from the .env file into the process.
load_dotenv()

# Example: mysql+pymysql://user:password@localhost:3306/inventory_db
DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise RuntimeError(
        "DATABASE_URL is not set. Copy .env.example to .env and configure it."
    )

# `pool_pre_ping` transparently checks connections before using them,
# which avoids "MySQL server has gone away" errors on idle connections.
engine = create_engine(DATABASE_URL, pool_pre_ping=True)

# Each instance of SessionLocal is a single database session/conversation.
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class for all ORM models.
Base = declarative_base()


def get_db():
    """
    FastAPI dependency that yields a database session and always
    closes it afterwards (even if the request raises an error).
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
