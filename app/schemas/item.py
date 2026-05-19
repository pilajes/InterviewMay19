from pydantic import BaseModel, Field


class ItemCreate(BaseModel):
    name: str = Field(min_length=1, max_length=200)


class ItemUpdate(BaseModel):
    completed: bool | None = None
    name: str | None = None


class Item(BaseModel):
    id: int
    name: str
    completed: bool = False
