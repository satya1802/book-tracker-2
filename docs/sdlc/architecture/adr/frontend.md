<!-- sdlc:auto:start adr -->
# ADR-0001: Use React 19 for Frontend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- React 19
- Vue
- Svelte

## Decision Outcome

Chosen option: React 19, because Drives the interactive list-and-form screens — library view, status filter, add/edit with instant updates — and stores the opaque session token to send as Authorization: Bearer against the separate API origin.

## Consequences

A SPA needs its own responsive CSS work and client-side routing/guards for the sign-in redirect; served statically from Firebase Hosting.
<!-- sdlc:auto:end adr -->