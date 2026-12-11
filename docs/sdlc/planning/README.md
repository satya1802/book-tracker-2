# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### PLAN-EPIC-001 · approved · source: planning:EPIC-001

Accounts and private library access: email/password registration, sign-in, sign-out, session expiry, and strict per-user privacy with no sharing.

Each person has a private account secured by email and password; a user can register, sign in, sign out, and trust that their book collection is visible only to them. No sharing or social features (assumption: email/password login; each account's library is private to that user). Passwords stored hashed; sessions expire so an unattended account does not stay open indefinitely.

**Related:** US-001, US-002, US-003, US-004

### PLAN-EPIC-002 · approved · source: planning:EPIC-002

Adding books via Google Books catalog search (by title or ISBN) or manual entry, with graceful fallback when the catalog is unavailable.

Users build their library either by searching an online catalog to auto-fill details (cover, author) or by entering details manually. Catalog lookup uses the Google Books API (assumption: free, no key required for basic search; configurable via GOOGLE_BOOKS_API_KEY if rate limits require it).

**Related:** US-005, US-006, US-007

### PLAN-EPIC-003 · approved · source: planning:EPIC-003

Core tracking actions once a book is in the library: reading status, rating, notes, editing, and removal.

Once a book is in the library, the user can set its reading status (want to read, currently reading, finished), rate it, write a short personal note or review, edit its details, and remove it. These are the core tracking actions of the reading log; reading-statistics dashboards and yearly goals are deliberately out of scope.

**Related:** US-008, US-009, US-010, US-011, US-012, US-013

### PLAN-EPIC-004 · approved · source: planning:EPIC-004

A responsive, free-to-use web experience across desktop and mobile browsers, with no payments or billing.

The product is a responsive website that works on desktop and mobile browsers (assumption: responsive web app only, no native mobile app). There are no payments, plans, or billing -- the app is free to use (assumption).

**Related:** US-014, US-015
<!-- sdlc:auto:end narrative -->
