# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-SCOPE · approved · source: architecture:summary

Book tracker 1 is a free, responsive personal reading log; reading-statistics dashboards and yearly goals are explicitly out of scope for this architecture.

Architecture v1 summary states the product is a lightweight, free, responsive personal reading log with strictly per-user private libraries. Explicitly out of scope: reading-statistics dashboards and yearly goals.

### ARCH-COMP-WEB · approved · source: architecture:components.web

React 19 single-page app provides the full UI: registration, sign-in, library list with status filter, add/edit book (search or manual), ratings and notes.

Component 'web' — React Web SPA (React 19). Responsive desktop/mobile UI for registration, sign-in, library list with status filter, add/edit book (search or manual), ratings and notes. Stores the opaque session token returned by the API and sends it as `Authorization: Bearer` on every subsequent API call.

**Related:** ARCH-COMP-API, ARCH-PATH-REGISTER, ARCH-PATH-ADD-BOOK, ARCH-PATH-MANAGE-BOOK

### ARCH-COMP-API · approved · source: architecture:components.api

FastAPI 0.115 backend is the single API origin: auth with server-side sessions, per-user book CRUD, status/rating/note management, filtering, Google Books relay, and verification/reset email sending.

Component 'api' — FastAPI Backend (FastAPI 0.115). Handles auth (register, sign-in, sign-out, session expiry), per-user library CRUD, status/rating/note management, filtering, Google Books search relay with fallback, and sending verification/reset email.

**Related:** ARCH-COMP-WEB, ARCH-COMP-DB, ARCH-COMP-CATALOG, ARCH-COMP-SMTP, ARCH-PATH-REGISTER, ARCH-PATH-ADD-BOOK, ARCH-PATH-MANAGE-BOOK

### ARCH-COMP-DB · approved · source: architecture:components.db

PostgreSQL 16 on Cloud SQL stores users, sessions and each user's private books, with owner_id foreign keys enforcing per-user isolation.

Component 'db' — PostgreSQL Database (PostgreSQL 16 on Cloud SQL). Stores users (hashed passwords), opaque sessions, and each user's private books with status, rating and note. Enforces per-user isolation via owner_id foreign keys.

**Related:** ARCH-COMP-API, ARCH-DATA-MODEL

### ARCH-COMP-CATALOG · approved · source: architecture:components.books_catalog

Google Books API is an external catalog searched by title or ISBN to auto-fill cover, title and author.

Component 'books_catalog' — Google Books Catalog (external, Google Books API). External catalog searched by title or ISBN; returns cover, title and author for auto-fill. Accessed only via the API's relay endpoint.

**Related:** ARCH-COMP-API, ARCH-PATH-ADD-BOOK, ARCH-ENDPOINTS-CATALOG

### ARCH-COMP-SMTP · approved · source: architecture:components.email_smtp

External SMTP server sends account verification and password-reset emails on behalf of the API.

Component 'email_smtp' — SMTP Email (external, SMTP server). Sends account verification and password-reset messages triggered by the API.

**Related:** ARCH-COMP-API, ARCH-ENDPOINTS-AUTH

### ARCH-PATH-REGISTER · approved · source: architecture:critical_paths.register_login

New user registers with email+password; password is hashed, an empty private library is created, and an opaque server-side session token is issued and returned in the response body.

Critical path: Register and sign-in with opaque session token. New user registers with email + password meeting minimum rules; password is hashed, an empty private library is created, and a server-side session is issued. The token is returned in the response body, stored by the SPA, and sent as `Authorization: Bearer` on subsequent calls. Duplicate email and weak/invalid input are rejected without leaking which field was wrong.

**Related:** ARCH-COMP-WEB, ARCH-COMP-API, ARCH-COMP-DB, ARCH-ENDPOINTS-AUTH, ARCH-DATA-MODEL

### ARCH-PATH-ADD-BOOK · approved · source: architecture:critical_paths.add_book_search

Signed-in user searches Google Books by title/ISBN via the API relay, picks a result to pre-fill a new book, then saves; if the catalog is unavailable the API signals this so the UI offers manual entry.

Critical path: Add book via Google Books search with fallback. Signed-in user searches the catalog by title or ISBN. The API relays the query to Google Books and returns normalized results (cover, title, author). The user picks a result to pre-fill a new book, reviews/adjusts, and saves. If the catalog is unreachable or rate-limited, the API returns a clear unavailable signal (503) so the UI offers manual entry.

**Related:** ARCH-COMP-WEB, ARCH-COMP-API, ARCH-COMP-CATALOG, ARCH-ENDPOINTS-CATALOG, ARCH-ENDPOINTS-BOOKS

### ARCH-PATH-MANAGE-BOOK · approved · source: architecture:critical_paths.manage_book

User updates status, rating or note, or removes a book, all scoped strictly to their own library; every write re-checks ownership.

Critical path: Manage book status, rating, note and removal. User updates a book's reading status, rating within range, or short note, all scoped to their own library; title is required on edit. Removal asks for confirmation on the client, then deletes the book with its status, rating and note. Every write re-checks that the book belongs to the signed-in user.

**Related:** ARCH-COMP-WEB, ARCH-COMP-API, ARCH-COMP-DB, ARCH-ENDPOINTS-BOOKS, ARCH-DATA-MODEL

### ARCH-DATA-MODEL · approved · source: architecture:entities

Four relational entities: users, sessions, email_tokens, and books, with books owned per-user via owner_id.

Entities as defined in architecture v1:
- users: id, email, password_hash, email_verified, created_at
- sessions: id, user_id, token_hash, expires_at, revoked_at, created_at
- email_tokens: id, user_id, token_hash, purpose, expires_at, used_at
- books: id, owner_id, title, author, isbn, cover_url, status, rating, note, created_at, updated_at

**Related:** ARCH-COMP-DB, ARCH-PATH-REGISTER, ARCH-PATH-MANAGE-BOOK

### ARCH-ENDPOINTS-AUTH · approved · source: architecture:endpoints.auth

Seven auth endpoints cover registration, login, logout, session check, email verification and password reset, all with generic error messages to avoid leaking account details.

- POST /auth/register: create account with email/password; validates format/strength, rejects duplicate email generically, starts empty private library, issues a session.
- POST /auth/login: sign in; returns opaque session token in body on success, generic invalid-credentials message otherwise.
- POST /auth/logout: revoke current session.
- GET /auth/me: return signed-in user; validates session not expired or revoked.
- POST /auth/verify-email: confirm account email using one-time SMTP token.
- POST /auth/password-reset/request: send reset email via SMTP; always returns success to avoid leaking account existence.
- POST /auth/password-reset/confirm: set new password using one-time reset token.

**Related:** ARCH-COMP-API, ARCH-COMP-SMTP, ARCH-PATH-REGISTER, ARCH-DATA-MODEL

### ARCH-ENDPOINTS-CATALOG · approved · source: architecture:endpoints.catalog

Single relay endpoint for Google Books search with normalized results or a 503 fallback signal.

- GET /catalog/search: relay a title or ISBN search to Google Books; returns normalized cover/title/author, or 503 when the catalog is unavailable or rate-limited so the UI offers manual entry.

**Related:** ARCH-COMP-API, ARCH-COMP-CATALOG, ARCH-PATH-ADD-BOOK

### ARCH-ENDPOINTS-BOOKS · approved · source: architecture:endpoints.books

Five endpoints cover per-user book list/filter, create, read, update and delete, all scoped to the owner.

- GET /books: list signed-in user's books, optional status filter; returns only this user's library.
- POST /books: add a book (from catalog result or manual); requires title, defaults status to want_to_read.
- GET /books/{id}: get one of the user's own books with status, rating, note.
- PATCH /books/{id}: update details, status, rating or note; rejects empty title; scoped to owner.
- DELETE /books/{id}: remove a book with its status, rating and note from the user's library.

**Related:** ARCH-COMP-API, ARCH-COMP-DB, ARCH-PATH-ADD-BOOK, ARCH-PATH-MANAGE-BOOK

### ARCH-DEPLOY-WEB · approved · source: architecture:deployment_nodes.web

React 19 SPA is built statically and served via Firebase Hosting.

Deployment node: Web SPA on Firebase Hosting, React 19 static build.

**Related:** ARCH-COMP-WEB

### ARCH-DEPLOY-API · approved · source: architecture:deployment_nodes.api

FastAPI backend runs as one Docker container on a Compute Engine VM under Uvicorn.

Deployment node: API Container on Compute Engine VM (Docker), FastAPI 0.115 on Python (Uvicorn).

**Related:** ARCH-COMP-API, ARCH-DEPLOY-REGISTRY, ARCH-DEPLOY-SECRETS

### ARCH-DEPLOY-DB · approved · source: architecture:deployment_nodes.db

Managed Cloud SQL instance runs PostgreSQL 16.

Deployment node: Database on Cloud SQL for PostgreSQL, PostgreSQL 16.

**Related:** ARCH-COMP-DB

### ARCH-DEPLOY-SECRETS · approved · source: architecture:deployment_nodes.secrets

Secrets are held in a managed Secret Manager store.

Deployment node: Secrets via Secret Manager (managed).

**Related:** ARCH-DEPLOY-API

### ARCH-DEPLOY-REGISTRY · approved · source: architecture:deployment_nodes.image_registry

Docker images for the API are stored in Artifact Registry.

Deployment node: Image Registry via Artifact Registry, Docker images.

**Related:** ARCH-DEPLOY-API

### ARCH-TECH-FRONTEND · approved · source: architecture:technology_decisions.frontend

React 19 chosen over Vue/Svelte for the interactive list-and-form screens and session-token handling.

Technology decision — Frontend: React 19 (alternatives considered: Vue, Svelte). Rationale: drives the interactive list-and-form screens — library view, status filter, add/edit with instant updates — and stores the opaque session token to send as Authorization: Bearer against the separate API origin.

**Related:** ARCH-COMP-WEB

### ARCH-TECH-BACKEND · approved · source: architecture:technology_decisions.backend

FastAPI 0.115 chosen over Flask/Django for the well-defined auth+CRUD+relay surface with Pydantic validation.

Technology decision — Backend: FastAPI 0.115 (alternatives considered: Flask, Django). Rationale: handles the small, well-defined surface — auth with server-side sessions, per-user CRUD, and relaying searches to Google Books — with Pydantic validation and async HTTP calls to the catalog.

**Related:** ARCH-COMP-API

### ARCH-TECH-DATABASE · approved · source: architecture:technology_decisions.database

PostgreSQL 16 chosen over MySQL/SQLite for relational ownership enforcement and indexed status filtering at scale.

Technology decision — Database: PostgreSQL 16 (alternatives considered: MySQL, SQLite). Rationale: keeps accounts, sessions and books relational with owner_id foreign keys enforcing per-user privacy; filtering by reading status is a plain indexed query and it holds thousands of books per user comfortably.

**Related:** ARCH-COMP-DB

### ARCH-TECH-CLOUD · approved · source: architecture:technology_decisions.cloud

Google Cloud chosen over Azure/On-prem to host the SPA, API and database as managed, scale-to-idle services alongside Google Books.

Technology decision — Cloud: Google Cloud (alternatives considered: Azure, On-prem). Rationale: hosts the SPA (Firebase Hosting), the API (Compute Engine VM) and the database (Cloud SQL) as managed services that scale down when idle, and sits naturally beside the Google Books catalog.

**Related:** ARCH-DEPLOY-WEB, ARCH-DEPLOY-API, ARCH-DEPLOY-DB, ARCH-COMP-CATALOG
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| web | React Web SPA | React 19 | Responsive desktop/mobile UI for registration, sign-in, library list with status filter, add/edit book (search or manual), ratings and notes. Stores the opaque session token and sends it as Authorization: Bearer on every API call. | api |
| api | FastAPI Backend | FastAPI 0.115 | Auth (register, sign-in, sign-out, session expiry), per-user library CRUD, status/rating/note management, filtering, Google Books search relay with fallback, and sending verification/reset email. | db, books_catalog, email_smtp |
| db | PostgreSQL Database | PostgreSQL 16 (Cloud SQL) | Stores users (hashed passwords), opaque sessions, and each user's private books with status, rating and note. Enforces per-user isolation via owner_id foreign keys. | — |
| books_catalog | Google Books Catalog (external) | Google Books API | External catalog searched by title or ISBN; returns cover, title and author for auto-fill. | — |
| email_smtp | SMTP Email (external) | SMTP server | Sends account verification and password-reset messages. | — |

```mermaid
graph TD
  c_web["React Web SPA"]
  c_api["FastAPI Backend"]
  c_db["PostgreSQL Database"]
  c_books_catalog["Google Books Catalog (external)"]
  c_email_smtp["SMTP Email (external)"]
  c_web --> c_api
  c_api --> c_db
  c_api --> c_books_catalog
  c_api --> c_email_smtp
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Register and sign-in with opaque session token

New user registers with email + password meeting minimum rules; password is hashed, an empty private library is created, and a server-side session is issued. The token is returned in the response body, stored by the SPA, and sent as Authorization: Bearer on subsequent calls. Duplicate email and weak/invalid input are rejected without leaking which field was wrong.

- **Components:** web, api, db, email_smtp
- **Modules:** auth_router, auth_service, password_hasher, session_store, user_repository
- **Key functions:** register(email, password), hash_password(password), create_session(user_id), authenticate(email, password), get_user_by_email(email)

```mermaid
sequenceDiagram
  participant U as Browser SPA
  participant A as FastAPI
  participant D as PostgreSQL
  U->>A: POST /auth/register email + password
  A->>D: find user by email
  D-->>A: none
  A->>A: validate and hash password
  A->>D: insert user and empty library
  A->>D: insert session row with opaque token
  A-->>U: 201 token in body
  U->>A: GET /books Authorization Bearer token
  A->>D: validate session not expired
  A-->>U: 200 user books only
```

### Add book via Google Books search with fallback

Signed-in user searches the catalog by title or ISBN. The API relays the query to Google Books and returns normalized results (cover, title, author). The user picks a result to pre-fill a new book, reviews/adjusts, and saves. If the catalog is unreachable or rate-limited, the API returns a clear unavailable signal so the UI offers manual entry.

- **Components:** web, api, books_catalog, db
- **Modules:** catalog_router, catalog_client, books_router, books_service, book_repository
- **Key functions:** search_catalog(query), normalize_results(payload), create_book(owner_id, book_data), handle_catalog_error(exc)

```mermaid
sequenceDiagram
  participant U as Browser SPA
  participant A as FastAPI
  participant G as Google Books
  participant D as PostgreSQL
  U->>A: GET /catalog/search q=title or isbn
  A->>G: GET volumes query
  alt catalog reachable
    G-->>A: results
    A-->>U: normalized list cover title author
    U->>A: POST /books prefilled details
    A->>D: insert book owner_id status want_to_read
    A-->>U: 201 created book
  else unreachable or rate limited
    G-->>A: error or timeout
    A-->>U: 503 lookup unavailable use manual entry
  end
```

### Manage book status, rating, note and removal

User updates a book's reading status, rating within range, or short note, all scoped to their own library; title is required on edit. Removal asks for confirmation on the client, then deletes the book with its status, rating and note. Every write re-checks that the book belongs to the signed-in user.

- **Components:** web, api, db
- **Modules:** books_router, books_service, book_repository, ownership_guard
- **Key functions:** update_book(owner_id, book_id, changes), set_status(book_id, status), set_rating(book_id, rating), set_note(book_id, note), delete_book(owner_id, book_id), assert_owner(owner_id, book_id)

```mermaid
sequenceDiagram
  participant U as Browser SPA
  participant A as FastAPI
  participant D as PostgreSQL
  U->>A: PATCH /books/id status finished Bearer token
  A->>D: validate session
  A->>D: select book where id and owner_id
  D-->>A: book found
  A->>D: update status
  A-->>U: 200 updated book
  U->>A: DELETE /books/id after confirm
  A->>D: delete where id and owner_id
  A-->>U: 204 removed
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Web SPA | Firebase Hosting | React 19 static build | CDN-served static assets | dev |
| API Container | Compute Engine VM (Docker) | FastAPI 0.115 on Python (Uvicorn) | single small VM, vertical as needed | dev |
| Database | Cloud SQL for PostgreSQL | PostgreSQL 16 | single instance, scales down when idle | dev |
| Secrets | Secret Manager | managed | n/a | dev |
| Image Registry | Artifact Registry | Docker images | n/a | dev |

| Source | Target | Protocol |
|---|---|---|
| Web SPA | API Container | HTTPS (Authorization Bearer token) |
| API Container | Database | PostgreSQL over Cloud SQL connector (TLS) |
| API Container | Secrets | HTTPS (Secret Manager) |

```mermaid
graph LR
  n_Web_SPA["Web SPA<br/>Firebase Hosting"]
  n_API_Container["API Container<br/>Compute Engine VM (Docker)"]
  n_Database["Database<br/>Cloud SQL for PostgreSQL"]
  n_Secrets["Secrets<br/>Secret Manager"]
  n_Image_Registry["Image Registry<br/>Artifact Registry"]
  n_Web_SPA -->|"HTTPS (Authorization Bearer token)"| n_API_Container
  n_API_Container -->|"PostgreSQL over Cloud SQL connector (TLS)"| n_Database
  n_API_Container -->|"HTTPS (Secret Manager)"| n_Secrets
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | React 19 | [ADR-0001](adr/frontend.md) |
| Backend | FastAPI 0.115 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | Google Cloud | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
