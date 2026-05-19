from app.schemas.item import Item, ItemCreate, ItemUpdate

_store: dict[int, Item] = {}
_next_id = 1


class ItemNotFound(Exception):
    pass


def list_items() -> list[Item]:
    return list(_store.values())


def get_item(item_id: int) -> Item:
    item = _store.get(item_id)
    if item is None:
        raise ItemNotFound
    return item


def create_item(data: ItemCreate) -> Item:
    global _next_id
    item = Item(id=_next_id, name=data.name)
    _store[_next_id] = item
    _next_id += 1
    return item


def update_item(item_id: int, data: ItemUpdate) -> Item:
    item = get_item(item_id)
    updates = data.model_dump(exclude_unset=True)
    updated = item.model_copy(update=updates)
    _store[item_id] = updated
    return updated
