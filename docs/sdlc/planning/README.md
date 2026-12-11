# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Gives each user a private account secured by email/password, with sign-in, sign-out, and session expiry, so that a user's reading log is visible only to them.

Scope: email/password registration and sign-in, sign-out, session expiry after inactivity, and per-user library isolation with no sharing or social features. Assumption stated in epic: email/password login; each account's library is private to that user. Passwords are stored hashed; sessions expire to protect unattended devices.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Lets users build their library either by searching an online catalog (title or ISBN) to auto-fill details, or by entering book details manually.

Catalog lookup uses the Google Books API. Assumption stated in epic: free, no key required for basic search; configurable via GOOGLE_BOOKS_API_KEY if rate limits require it (placeholder used for the key: <google-books-api-key>). Manual entry exists as a fallback and as a first-class path when the catalog doesn't cover a book.

**Related:** US-005, US-006, US-007

### EPIC-003 · approved · source: planning:EPIC-003

Covers the core tracking actions on a book already in the library: setting/filtering reading status, rating, notes, editing details, and removal.

Epic explicitly scopes these as the core reading-log actions and states that reading-statistics dashboards and yearly goals are deliberately out of scope.

**Related:** US-008, US-009, US-010, US-011, US-012, US-013

### EPIC-004 · approved · source: planning:EPIC-004

Delivers the product as a responsive website usable on both desktop and mobile browsers, free of any payment barriers.

Assumptions stated in epic: responsive web app only, no native mobile app; no payments, plans, or billing — the app is free to use.

**Related:** US-014, US-015

### SPRINT-1 · approved · source: planning:Sprint 1

Sprint 1 goal: stand up authentication, session management, private per-user library access, and catalog search. Capacity 20 points.

Items inferred to belong here based on the sprint goal text matching EPIC-001 (and its stories US-001 to US-004) plus US-005 (catalog search from EPIC-002). The plan input lists items as a flat backlog without explicit per-sprint nesting, so this sprint-to-item mapping is inferred from the stated goal wording rather than given directly.

**Related:** EPIC-001, US-001, US-002, US-003, US-004, US-005

### SPRINT-2 · approved · source: planning:Sprint 2

Sprint 2 goal: deliver full book management — catalog-unavailable fallback, manual add, status, rating, notes, edit, and remove. Capacity 20 points.

Items inferred to belong here based on the sprint goal text matching US-006, US-007 (from EPIC-002) and all of EPIC-003's stories (US-008 to US-013). As with Sprint 1, this mapping is inferred from goal wording since the input gives a flat item list, not explicit per-sprint assignment.

**Related:** US-006, US-007, EPIC-003, US-008, US-009, US-010, US-011, US-012, US-013

### SPRINT-3 · approved · source: planning:Sprint 3

Sprint 3 goal: polish responsive layout across all screens and confirm the app remains free to use. Capacity 20 points.

Items inferred to belong here based on the sprint goal text matching EPIC-004 and its stories (US-014, US-015). This mapping is inferred from goal wording since the input gives a flat item list, not explicit per-sprint assignment.

**Related:** EPIC-004, US-014, US-015
<!-- sdlc:auto:end narrative -->
