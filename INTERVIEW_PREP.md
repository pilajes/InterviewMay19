# Senior Backend SWE — Interview Prep

Prep guide for a **30–60 minute technical screen** on web services. Your runnable scaffold is in this repo: FastAPI + pytest + httpx + optional SQLAlchemy path. Practice narrating decisions out loud, not just typing.

---

## Before You Walk In

Confirm these work from memory (no googling under pressure):

```bash
source .venv/bin/activate
pytest -q
uvicorn app.main:app --reload
```

Know where to add code:

| Layer | Path | Responsibility |
|-------|------|----------------|
| HTTP / status codes | `app/routes/` | Thin handlers, map exceptions → HTTP |
| Contracts | `app/schemas/` | Pydantic request/response models |
| Business logic | `app/services/` | Rules, storage, external calls |
| Persistence (later) | `app/models/` | SQLAlchemy entities |
| Tests | `tests/` | Happy path, 404, 422 |

---

## Format: What to Expect

### Most likely — Live feature on existing code (~30 min)

- “Add an endpoint that…”
- “Add filtering / pagination / sorting”
- “Persist tasks to a database”
- “Call an external API and return aggregated data”
- “Add validation and proper error responses”
- “Write a test for the new behavior”
- “Fix this bug / extend this handler”

**They evaluate:** structure, requirement clarification, tradeoff discussion, speed, tests, communication.

### Also likely — Code reading & modification

- Starter repo with a deliberate bug or missing edge case
- “Refactor this so routes stay thin”
- “Why is this slow / wrong status code?”

### Possible at senior level — Design discussion (no coding)

- Rate limiting, caching, idempotency, retries, schema design, observability
- “How would you scale this?” “What breaks first?”

### Almost always — Project retrospective

Prepare **2–3 stories** (Context → Your role → Hard problem → Outcome → What you’d do differently).

---

## Sample Questions: Implementation (Coding)

Practice these on **this repo** until you can ship one in ~15 minutes.

### API & CRUD

1. Add `DELETE /items/{id}` with 204 No Content.
2. Add `PUT /items/{id}` for full replacement vs `PATCH` for partial — when would you use each?
3. Add `GET /items?completed=true` and `?completed=false`.
4. Add pagination: `GET /items?limit=10&offset=0` — discuss default limits and max cap.
5. Add sorting: `?sort=created_at` or `?sort=-name` — where does sorting live (DB vs in-memory)?
6. Reject duplicate task names with **409 Conflict**.
7. Trim whitespace on `name`; reject empty strings after trim (**422**).
8. Add `completed_at` timestamp when marking complete; clear it when un-completing.

### Validation & errors

9. Return **422** with clear body for invalid JSON and field errors — what does FastAPI give you by default?
10. Add a global handler for `ItemNotFound` instead of try/except in every route — pros/cons?
11. Return **400** vs **422** — when is each appropriate?
12. Add request ID middleware and include it in error JSON for support/debugging.

### Persistence

13. Replace in-memory store with **SQLite + SQLAlchemy** — outline tables, session lifecycle, migrations (or skip migrations for interview).
14. Add a unique index on `name` — what happens on conflict at the DB layer?
15. Implement “get or create” idempotently using a client-supplied `Idempotency-Key` header.
16. Discuss **N+1 queries** when listing items with related data — how would you eager-load?

### External services

17. Add `GET /items/{id}/weather` that calls a public HTTP API via **httpx** — sync vs async route?
18. Set **timeouts** on outbound calls; map timeout to **504** and upstream failure to **502**.
19. Add **retries** with backoff for transient 5xx — when should you *not* retry?
20. Cache external API responses for 60s — where (in-memory dict vs Redis) and cache key design?

### Concurrency & reliability

21. Two requests create the same item concurrently — how does your in-memory counter behave? Fix with DB or lock.
22. Explain **idempotency** for `POST /items` — design `PUT` with client-generated UUID as alternative.
23. “At-least-once” delivery to a queue — how do consumers stay idempotent?

### Testing

24. Add `test_create_and_get_item` — POST then GET by id.
25. Add `test_get_item_404`.
26. Add `test_create_item_validation_422` for empty name.
27. Add `test_patch_mark_complete`.
28. How do you test an endpoint that calls an external API? (**httpx mock**, dependency override, `respx`.)
29. What’s the difference between unit tests (service) vs integration tests (TestClient)?

### Refactoring & structure

30. Move duplicate 404 handling to a single place.
31. Introduce a **repository** interface: `ItemRepository` with in-memory and SQL implementations.
32. Add dependency injection: `get_item_service()` via `Depends()` for testability.

---

## Sample Questions: Senior “Why / How” (Discussion)

### REST & HTTP

1. When do you use **201** vs **200**? **204** vs **200** with body?
2. **PUT** vs **PATCH** — idempotency semantics?
3. Design status codes for: validation error, auth failure, conflict, rate limit, downstream timeout.
4. How do you version a public API (`/v1`, headers, compatibility policy)?
5. Pagination: offset/limit vs cursor — tradeoffs at scale?

### Async & performance

1. When does `async def` in FastAPI actually help?
2. What happens if you use a **blocking** DB driver inside `async def`?
3. How would you profile a slow endpoint (logging, APM, timing middleware)?
4. Connection pooling — why it matters for DB and HTTP clients.

### Data & modeling

1. How would you model tasks with **tags**, **assignees**, or **soft delete**?
2. Normalization vs denormalization for a read-heavy dashboard.
3. Migration strategy when adding a non-null column to a large table.

### Security & operations (light touch if no auth in exercise)

1. Input validation vs output encoding — what’s Pydantic solving?
2. Rate limiting strategies (token bucket, per-IP vs per-API-key).
3. Structured logging — what fields do you always log?
4. Health vs readiness vs liveness probes in production.

### System design (10–15 min whiteboard)

1. Design a **task API** for 1M DAU — API layer, DB, caching, background jobs.
2. Add **rate limiting** without killing legitimate burst traffic.
3. Design **webhook delivery** with retries and dead-letter queue.
4. How do you implement **exactly-once** payment processing? (Spoiler: you usually aim for at-least-once + idempotency.)

---

## Sample Questions: Debugging & Incidents

1. “Users see intermittent 500s” — how do you triage (logs, metrics, traces, reproduce)?
2. “List endpoint got slow after launch” — indexes, N+1, pagination missing, table scan.
3. “Duplicate tasks created” — double-submit, retry without idempotency, race on counter.
4. “Deploy broke clients” — backward-compatible API changes, contract tests.

---

## Sample Questions: Behavioral / Retro

Use **STAR** but always end with **learning**.

1. Tell me about a time you **owned** a backend service end-to-end.
2. A production incident you helped resolve — what was the root cause and follow-up?
3. A technical decision you disagreed with — how did you handle it?
4. Something you **refactored** that reduced bugs or improved velocity — metrics?
5. A time you had to **cut scope** to ship — what did you defer and why?
6. What would you do **differently** on your last major API project?

**Strong senior signals:** business impact, reliability, tradeoffs, mentorship, post-incident action items.

---

## 15-Minute Drills (Do Tonight)

| Drill | Goal |
|-------|------|
| Add `?completed=` filter | Query params + service filter |
| Add `test_get_item_404` | pytest + TestClient |
| Add PATCH test for complete toggle | Assert JSON shape |
| Sketch SQLite schema on paper | `items(id, name, completed, created_at)` |
| Explain async vs sync for 2 min out loud | No slides |
| One project story, 3 min timed | Context → impact → learning |

---

## Answers You Should Have Ready (Cheat Sheet)

### Async in FastAPI

- **Use async** when the route awaits non-blocking I/O (async HTTP client, async DB).
- **Stay sync** for pure CPU or in-memory work; FastAPI runs sync routes in a thread pool.
- **Avoid** blocking calls inside `async def` without `run_in_executor`.

### Error handling downstream

- Timeouts on every outbound call.
- Retries only for idempotent ops or with idempotency keys.
- Map failures to **502/503/504**, log correlation ID, don’t leak internal stack traces to clients.

### Testing pyramid (pragmatic)

- **Unit:** service rules with fake repository.
- **Integration:** `TestClient` against real app wiring.
- **Contract:** optional for external APIs.

### Idempotency

- **GET, PUT, DELETE** — idempotent by HTTP semantics (with caveats).
- **POST** — not idempotent; use idempotency keys or unique constraints.

---

## Optional Libraries (Longer Interview)

Already in `requirements.txt`: `fastapi`, `uvicorn`, `pytest`, `httpx`, `pydantic`.

Add when asked to persist or go async-heavy:

```text
sqlalchemy
aiosqlite
pytest-asyncio
```

Install only if the prompt needs a DB — don’t over-install before the session unless instructions say to.

---

## Communication Checklist (Often Half the Score)

- [ ] Repeat the requirement back; state assumptions (“in-memory is fine unless you want SQLite”).
- [ ] Outline files you’ll touch before coding.
- [ ] Call out tradeoffs (“PATCH in service keeps routes thin”).
- [ ] Run `pytest` before saying done.
- [ ] Mention what you’d add with more time (auth, metrics, migrations).

---

## AI / Independence Expectations

Interviewers may care that you **understand** what you ship:

- Be ready to explain every line you added without autocomplete.
- If you used a scaffold beforehand, say so — then demonstrate you can extend it live.
- Prefer small, correct diffs over large copied blocks.

---

## Quick Reference: This Repo’s Endpoints

| Method | Path | Notes |
|--------|------|-------|
| GET | `/health` | Smoke test |
| GET | `/items` | List |
| POST | `/items` | Body: `{"name": "..."}` |
| GET | `/items/{id}` | 404 if missing |
| PATCH | `/items/{id}` | Body: `{"completed": true}` |

OpenAPI UI while server runs: http://127.0.0.1:8000/docs

Good luck — run one drill, sleep, narrate tomorrow.
