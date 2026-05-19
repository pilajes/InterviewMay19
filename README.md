# Interview Task Tracker

Minimal FastAPI backend + React todo frontend for interview prep. In-memory storage, typed Pydantic contracts, thin routes over a service layer.

## Quick start

### Backend

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API: http://127.0.0.1:8000  
Docs: http://127.0.0.1:8000/docs

### Frontend

```bash
cd frontend
npm install
npm run dev
```

UI: http://localhost:5173

Optional: set `VITE_API_URL` if the API is not at `http://127.0.0.1:8000`.

### Tests

```bash
pytest
```

## API

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check → `{"status": "ok"}` |
| GET | `/items` | List all items |
| POST | `/items` | Create item (`{"name": "..."}`) → 201 |
| GET | `/items/{id}` | Get one item |
| PATCH | `/items/{id}` | Partial update (`completed`, `name`) |

## Project layout

```
app/
  main.py           # FastAPI app, CORS, /health
  routes/items.py   # HTTP handlers
  schemas/item.py   # Pydantic models
  services/         # Business logic + in-memory store
  models/           # Placeholder for SQLAlchemy entities
tests/
frontend/
```

## Interview extension ideas (~10 min each)

1. **Filtering** — `GET /items?completed=true` query param in service + route
2. **Pagination** — `limit` / `offset` on list endpoint
3. **Persistence** — SQLAlchemy model in `app/models/`, swap service implementation (optional deps: `sqlalchemy`, `aiosqlite`, `pytest-asyncio`)
4. **Validation** — reject duplicates, trim whitespace, custom 400 responses
5. **External API** — `httpx.AsyncClient` in an async route; discuss blocking vs `async def`
6. **Tests** — 404 on missing id, create + PATCH flow, 422 validation
7. **Error handling** — timeouts/retries around httpx; map failures to 502/503
8. **Concurrency** — lock around in-memory dict or move to DB; idempotency on POST

## Talking points

### Async vs sync

- Use `async def` when awaiting non-blocking I/O (`httpx.AsyncClient`, async DB drivers).
- Sync routes are fine for in-memory logic; blocking sync DB drivers in `async def` block the event loop.
- External HTTP calls: prefer async client in async routes, or run sync calls in a thread pool.

### REST semantics

- GET: read, safe, idempotent
- POST: create, not idempotent by default
- PATCH: partial update
- 200 OK, 201 Created, 404 Not Found, 422 Unprocessable Entity (validation)
- Pagination: `limit`/`offset` or cursor; discuss tradeoffs

### Error handling

- Downstream failure: timeouts, retries with backoff, log context, return appropriate status (502/503)
- Validate at the boundary (Pydantic); map domain errors (`ItemNotFound`) to HTTP in routes

### Global handlers (add in `main.py`)

Register `@app.exception_handler` for domain exceptions and structured logging middleware when asked.
