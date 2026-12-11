<!-- sdlc:auto:start adr -->
# ADR-0002: Use FastAPI 0.115 for Backend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- FastAPI 0.115
- Flask
- Django

## Decision Outcome

Chosen option: FastAPI 0.115, because Handles the small, well-defined surface — auth with server-side sessions, per-user CRUD, and relaying searches to Google Books — with Pydantic validation and async HTTP calls to the catalog.

## Consequences

Runs as a single Docker container on a Compute Engine VM; horizontal scale would need session rows in the shared Cloud SQL (already the design) rather than in-process state.
<!-- sdlc:auto:end adr -->