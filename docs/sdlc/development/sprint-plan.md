# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Stand up authentication, session management, private per-user library access, and catalog search.

Capacity: 20 points · Committed: 19

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Register an account with email and password | 5 | backend-agent | — |
| US-002 | Story | Sign in to my account | 3 | backend-agent | US-001 |
| US-003 | Story | Sign out and session expiry | 3 | backend-agent | US-002 |
| US-004 | Story | See only my own library | 3 | backend-agent | US-002 |
| US-005 | Story | Search the online catalog by title or ISBN | 5 | integration-agent | US-002 |

## Sprint 2: Sprint 2

Deliver full book management: catalog-unavailable fallback, manual add, status, rating, notes, edit, and remove.

Capacity: 20 points · Committed: 19

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-006 | Story | Handle catalog lookup being unavailable or rate-limited | 3 | integration-agent | US-005 |
| US-007 | Story | Add a book by entering details manually | 3 | backend-agent | US-004 |
| US-008 | Story | Set and change a book's reading status | 2 | backend-agent | US-007 |
| US-009 | Story | Filter the library by reading status | 2 | frontend-agent | US-008 |
| US-010 | Story | Rate a book | 2 | backend-agent | US-007 |
| US-011 | Story | Write a short personal note or review | 2 | backend-agent | US-007 |
| US-012 | Story | Edit a book's details | 3 | backend-agent | US-007 |
| US-013 | Story | Remove a book from the library | 2 | backend-agent | US-007 |

## Sprint 3: Sprint 3

Polish responsive layout across all screens and confirm the app remains free to use.

Capacity: 20 points · Committed: 6

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-014 | Story | Use the app on desktop and mobile browsers | 5 | frontend-agent | US-004, US-007, US-012 |
| US-015 | Story | Free to use with no payment barriers | 1 | frontend-agent | — |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
