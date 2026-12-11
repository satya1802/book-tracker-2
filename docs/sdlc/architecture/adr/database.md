<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- MySQL
- SQLite

## Decision Outcome

Chosen option: PostgreSQL 16, because Keeps accounts, sessions and books relational with owner_id foreign keys enforcing per-user privacy; filtering by reading status is a plain indexed query and it holds thousands of books per user comfortably.

## Consequences

A managed Cloud SQL instance costs more than embedded SQLite but gives durability, backups and concurrent access the app relies on.
<!-- sdlc:auto:end adr -->