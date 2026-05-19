from fastapi import APIRouter, HTTPException

from app.schemas.item import Item, ItemCreate, ItemUpdate
from app.services import item_service
from app.services.item_service import ItemNotFound

router = APIRouter()


@router.get("", response_model=list[Item])
def list_items():
    return item_service.list_items()


@router.post("", response_model=Item, status_code=201)
def create_item(data: ItemCreate):
    return item_service.create_item(data)


@router.get("/{item_id}", response_model=Item)
def get_item(item_id: int):
    try:
        return item_service.get_item(item_id)
    except ItemNotFound:
        raise HTTPException(status_code=404, detail="Item not found")


@router.patch("/{item_id}", response_model=Item)
def update_item(item_id: int, data: ItemUpdate):
    try:
        return item_service.update_item(item_id, data)
    except ItemNotFound:
        raise HTTPException(status_code=404, detail="Item not found")
