"""
SQLAlchemy ORM models.

Each class maps to a table in the MySQL database.
"""

from sqlalchemy import Column, DECIMAL, Integer, String

from .database import Base


class Item(Base):
    """Represents a single inventory item (maps to the `items` table)."""

    __tablename__ = "items"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(100), nullable=False)
    cost = Column(DECIMAL(10, 2), nullable=False)
    quantity = Column(Integer, nullable=False)
