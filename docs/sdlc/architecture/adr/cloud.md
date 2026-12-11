<!-- sdlc:auto:start adr -->
# ADR-0004: Use Google Cloud for Cloud

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- Google Cloud
- Azure
- On-prem

## Decision Outcome

Chosen option: Google Cloud, because Hosts the SPA (Firebase Hosting), the API (Compute Engine VM) and the database (Cloud SQL) as managed services that scale down when idle, and sits naturally beside the Google Books catalog.

## Consequences

Ties operations to one provider; mitigated by standard Docker/PostgreSQL that are portable.
<!-- sdlc:auto:end adr -->