"""
API route definitions for inventory items.

Exposes the REST endpoints:
  POST   /items         -> create an item
  GET    /items         -> list all items
  DELETE /items/{id}    -> delete an item
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from . import models, schemas
from .database import get_db

router = APIRouter(prefix="/items", tags=["items"])


@router.post("", response_model=schemas.ItemResponse, status_code=status.HTTP_201_CREATED)
def create_item(item: schemas.ItemCreate, db: Session = Depends(get_db)):
    """Create a new inventory item and return it (with its new id)."""
    new_item = models.Item(
        name=item.name,
        cost=item.cost,
        quantity=item.quantity,
    )
    db.add(new_item)
    db.commit()
    db.refresh(new_item)  # Reload so `new_item.id` is populated.
    return new_item


@router.get("", response_model=list[schemas.ItemResponse])
def get_items(db: Session = Depends(get_db)):
    """Return all inventory items."""
    return db.query(models.Item).order_by(models.Item.id).all()


@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_item(item_id: int, db: Session = Depends(get_db)):
    """Delete an item by id. Returns 404 if the item does not exist."""
    item = db.query(models.Item).filter(models.Item.id == item_id).first()
    if item is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Item with id {item_id} not found",
        )
    db.delete(item)
    db.commit()
    # 204 responses have no body.
    return None
