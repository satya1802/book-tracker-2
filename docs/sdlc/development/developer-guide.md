# Developer Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start status -->
_Up to date._
<!-- sdlc:auto:end status -->

<!-- sdlc:auto:start source -->
Generated from commit `393a90c` · model `claude-sonnet-5`
<!-- sdlc:auto:end source -->

<!-- sdlc:auto:start overview -->
Book tracker 1 is a generated two-app repository from the Quorq AI SDLC platform: a Vite + React 19 single-page frontend that implements an approved, reviewed UI running on seeded sample data, and a FastAPI 0.115 backend that currently only exposes a health check and a stub auth flow (no approved architecture existed yet when it was generated). The backend persists through SQLAlchemy models with Alembic-managed migrations, defaulting to a local SQLite file but designed to run against PostgreSQL 16 (via docker-compose or a deployment's DATABASE_URL). The frontend talks to the backend through a generated openapi-fetch client (src/api/client.ts, src/api/schema.ts) and a small api.ts helper that manages the base URL and session token.
<!-- sdlc:auto:end overview -->

<!-- sdlc:auto:start prerequisites -->
- Node.js (for npm/Vite/React 19 frontend tooling)
- Python 3.12 (matches backend/Dockerfile)
- pip
- Docker and Docker Compose (optional, for the PostgreSQL 16 service in docker-compose.yml)
- PostgreSQL 16 (required for backend pytest per TESTING.md; not needed for a default SQLite run)
<!-- sdlc:auto:end prerequisites -->

<!-- sdlc:auto:start setup -->
1. Clone the repository.
2. cd backend
3. pip install -r requirements.txt
4. (Optional) Start a local PostgreSQL instance: from the repo root run `docker-compose up db` if you want to point DATABASE_URL at Postgres instead of the SQLite default.
5. uvicorn app.main:app --reload (starts the API; on startup it runs Alembic migrations and seeds initial users via app/seed.py)
6. In a separate terminal: cd frontend
7. npm install
8. npm run dev (starts the Vite dev server, which talks to the backend at VITE_API_BASE_URL or http://localhost:8000 by default)
<!-- sdlc:auto:end setup -->

<!-- sdlc:auto:start run -->
| Name | Command | Description |
|---|---|---|
| backend:dev | `uvicorn app.main:app --reload` | Runs the FastAPI backend locally with auto-reload; prepares the database (Alembic upgrade) and seeds users on startup. |
| backend:db | `docker-compose up db` | Starts the PostgreSQL 16 service defined in docker-compose.yml for local backend use. |
| frontend:dev | `npm run dev` | Starts the Vite dev server for the React frontend. |
| frontend:build | `npm run build` | Bundles the frontend for production (does not run typechecking). |
| frontend:preview | `npm run preview` | Serves the production build locally. |
| frontend:typecheck | `npm run typecheck` | Runs `tsc --noEmit` to typecheck the frontend. |
| frontend:gen-api | `npm run gen:api` | Exports the backend's OpenAPI schema and regenerates the typed frontend API client (src/api/schema.ts). |
<!-- sdlc:auto:end run -->

<!-- sdlc:auto:start structure -->
| Path | Purpose |
|---|---|
| `.devcontainer` | VS Code devcontainer configuration for a consistent development environment. |
| `.quorq` | Platform metadata (handoff.json) produced by the Quorq AI SDLC platform. |
| `backend` | FastAPI service: application code, migrations, tests, and scripts. |
| `backend/app` | Application source: main.py entrypoint, database.py (engine/session), models.py (SQLAlchemy entities), schemas.py (Pydantic/ApiModel schemas), auth.py (login/me routes), seed.py, api_model.py, routers/ package. |
| `backend/alembic` | Alembic migration environment and versioned migration scripts that define the database schema. |
| `backend/tests` | Pytest suite split into unit/ and integration/ tests. |
| `backend/scripts` | Utility scripts: export_openapi.py (OpenAPI export for the frontend client generator) and smoke.py. |
| `frontend` | Vite + React 19 single-page application (the approved, reviewed UI). |
| `frontend/src` | Frontend source: blocks/ (UI component vocabulary/screens), api/ (generated client and schema), lib/ (api, icons, navigate, ui helpers), main.tsx entrypoint, index.css. |
| `frontend/e2e` | Playwright end-to-end acceptance tests and support helpers. |
<!-- sdlc:auto:end structure -->

<!-- sdlc:auto:start conventions -->
- Backend Pydantic models all inherit from ApiModel (app/api_model.py) so JSON responses use camelCase field names.
- Backend routers are organized one per architecture component under app/routers/, registered on the FastAPI app in main.py.
- Unimplemented backend routes return a typed StubResponse placeholder rather than failing, keeping the service startable and its OpenAPI spec complete.
- Database schema changes go through Alembic migrations (backend/alembic/versions), never SQLAlchemy create_all.
- Each request gets its own DB session via the get_db dependency, closed in a finally block.
- Frontend never calls fetch directly for the API; all calls go through the generated client in src/api/client.ts, kept in sync with the backend via `npm run gen:api`.
- Session auth token is stored in localStorage (src/lib/api.ts) and sent as a bearer token on subsequent API calls.
- Both frontend and backend write JUnit XML test reports to a fixed reports/junit/ folder for the platform's test dashboard.
- Ruff is used for backend linting/formatting; ESLint and Prettier are used on the frontend.
<!-- sdlc:auto:end conventions -->

<!-- sdlc:auto:start testing -->
| Name | Command | Description |
|---|---|---|
| backend:test | `pytest` | Runs backend unit and integration tests (requires PostgreSQL; see TESTING.md). |
| backend:lint | `ruff check .` | Lints the backend Python code. |
| backend:format | `ruff format .` | Formats the backend Python code. |
| frontend:test | `npm test` | Runs Vitest component tests under src/. |
| frontend:lint | `npm run lint` | Runs ESLint over the frontend app; used as a development gate. |
| frontend:e2e | `npm run test:e2e` | Runs Playwright acceptance tests from e2e/, booting the backend and a built frontend locally unless E2E_BASE_URL is set. |
| frontend:e2e-install | `npm run test:e2e:install` | Installs the Chromium browser Playwright needs before running e2e tests. |
<!-- sdlc:auto:end testing -->

<!-- sdlc:auto:start troubleshooting -->
| Problem | Solution |
|---|---|
| Frontend requests to the backend are blocked by the browser (CORS error). | Set the backend's ALLOWED_ORIGINS environment variable to a comma-separated list including the frontend's origin; it defaults to the Vite dev server origins (localhost:5173). |
| `pytest` fails or cannot connect to a database. | The backend test suite requires PostgreSQL (see TESTING.md); start it with `docker-compose up db` from the repo root and point DATABASE_URL at it before running pytest. |
| Backend fails to start with an error about alembic.ini being missing. | Ensure alembic.ini and the alembic/ directory remain alongside app/ (both are copied into the Docker image); restore them if removed. |
| `npm run build` succeeds but the app fails type checks or fails to deploy. | Run `npm run typecheck` (`tsc --noEmit`) separately, since `build` does not typecheck; fix reported type errors before relying on a production build. |
<!-- sdlc:auto:end troubleshooting -->
