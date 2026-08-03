"""
Pydantic schemas.

These define the shape of data going in (requests) and out (responses).
They give us automatic validation and clean API documentation.
"""

from pydantic import BaseModel, Field


class ItemBase(BaseModel):
    """Fields shared by create and read operations."""

    name: str = Field(..., min_length=1, max_length=100, examples=["Keyboard"])
    cost: float = Field(..., ge=0, examples=[1200])
    quantity: int = Field(..., ge=0, examples=[3])


class ItemCreate(ItemBase):
    """Schema for the POST /items request body."""

    pass


class ItemResponse(ItemBase):
    """Schema returned by the API. Includes the database-generated id."""

    id: int

    # Allow Pydantic to read data directly from SQLAlchemy ORM objects.
    model_config = {"from_attributes": True}
