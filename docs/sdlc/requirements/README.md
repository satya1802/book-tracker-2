# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-TECH-001 · approved · source: requirements:technology-stack

Technology stack approved by the product owner: FastAPI backend, PostgreSQL database, React frontend, hosted on Google Cloud.

- Backend: FastAPI 0.115 -- handles auth, private per-user library storage, and relays searches to Google Books API; lean fit for a minimal product.
- Cloud: Google Cloud -- hosts website, FastAPI server and PostgreSQL as managed services; cheap/scales to near-zero when idle; pairs naturally with Google Books catalog.
- Database: PostgreSQL 16 -- stores tabular, private-per-user data (accounts, books, status, rating, notes); enforces per-user isolation; fast status filtering; scales to many users with thousands of books each.
- Frontend: React 19 -- responsive, interactive list-and-form screens (search, status toggling, filtering, edit) without page reloads.
Design must use exactly this stack, no substitutions.

### REQ-SVC-001 · approved · source: requirements:services

Two external runtime services approved: Google Books API for catalog search, and an SMTP server for account emails.

- Book catalog: Google Books API (custom integration, env GOOGLE_BOOKS_API_KEY) -- enables search by title/ISBN with auto-filled cover/author; free and keyless for basic search, key only needed to raise rate limits.
- Email: SMTP server (SaaS, env SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD) -- sends verification and password-reset emails for email/password accounts; simplest option, sufficient for low volume.
Required API keys/env vars: GOOGLE_BOOKS_API_KEY, SMTP_HOST, SMTP_PASSWORD, SMTP_PORT, SMTP_USER (store actual values as secrets, e.g. <smtp-password>, never literal credentials).

### REQ-SCOPE-001 · approved · source: requirements:scope

Delivery scope is lightweight: a private personal book library with manual/catalog add, status, rating, notes, filtering, and responsive layout. Reading-statistics dashboards and yearly goals are explicitly excluded.

In scope: private personal book library; add a book by manual entry; edit a book's details; reading status (want to read / currently reading / finished); filter library by status; rate a book; short personal note/review per book; remove a book; responsive desktop and mobile layout.
Out of scope -- do not design or build: reading statistics dashboards and yearly reading goals.
Requirements version 1, status approved.

### REQ-FEAT-001 · approved · source: requirements:feature:Sign-in & accounts

Email/password accounts with registration, sign-in, sign-out, session expiry, and strict per-user library privacy.

- Register: email + password meeting minimum requirements; rejected with helpful message if email invalid, password weak, or email already used; on success user is signed in to an empty private library.
- Sign in: email + password returns user to their own library; incorrect credentials show a generic invalid-credentials message.
- Sign out and session expiry: sign-out ends session; idle sessions beyond configured lifetime expire; either case requires signing in again before reaching the library.
- Open only your own library: signed-in users see/manage only their own books; unauthenticated access to library or a book directly redirects to sign-in.

**Related:** REQ-NFR-001, REQ-NFR-002, REQ-NFR-003, REQ-NFR-004

### REQ-FEAT-002 · approved · source: requirements:feature:Adding books

Books can be added via Google Books catalog search (with manual fallback) or fully manual entry.

- Search the online catalog: signed-in user searches by title/ISBN, sees results with cover/title/author; a clear 'no results' message offers manual entry if nothing matches.
- Add from search result: selecting a result pre-fills a new book with catalog details, reviewable/adjustable before saving.
- Fallback when catalog unavailable: if catalog unreachable or rate-limited, user is told lookup is temporarily unavailable and offered manual entry.
- Add manually: user types title/author etc.; saving without a title is rejected with a prompt.

**Related:** REQ-NFR-005

### REQ-FEAT-003 · approved · source: requirements:feature:Managing books

Each book supports a reading status, rating, personal note, editable details, and removal.

- Set reading status: want to read / currently reading / finished; saved and shown; new books default to 'want to read' until changed.
- Rate a book: rating within allowed range; can be changed or cleared later; current state saved and displayed.
- Personal note: short private note/review shown when viewing the book; editable or deletable, with updated/empty state saved.
- Edit details: title/author etc. editable regardless of origin (auto-filled or manual); clearing the title rejects the save with a prompt to keep at least a title.
- Remove a book: deletes book plus its status, rating and note after confirmation; cancelling leaves the book unchanged.

**Related:** REQ-NFR-007

### REQ-FEAT-004 · approved · source: requirements:feature:Filtering the library

Library can be filtered to show only books of a chosen reading status, and the filter can be cleared.

- Filter by reading status: selecting a status (e.g. 'currently reading') shows only matching books.
- Clearing the filter shows all books again regardless of status.

### REQ-FEAT-005 · approved · source: requirements:feature:Responsive experience

The app is a responsive, free-to-use website working on both mobile and desktop browsers.

- Responsive layout: library and add/edit screens adapt to screen size, keeping the same features available on mobile and desktop.
- Free to use: every feature is available with no payment, subscription, or billing details requested at any point.

**Related:** REQ-NFR-006

### REQ-NFR-001 · approved · source: requirements:NFR-001

[privacy] Each user's library is strictly private; unauthenticated users see no book data.

A signed-in user can see and manage only the books in their own account; one user's books are never returned or shown to another user. Anyone not signed in is sent to sign-in with no book data shown.

### REQ-NFR-002 · approved · source: requirements:NFR-002

[security] Passwords must be stored only in hashed form, never as plain text.

Account passwords are stored only in hashed form and never kept as plain text.

### REQ-NFR-003 · approved · source: requirements:NFR-003

[security] Sessions must end on sign-out and after a configured inactivity period.

Signing out ends the session so the user must sign in again. A session left idle beyond the configured lifetime expires and requires signing in again before any protected part of the app can be used.

### REQ-NFR-004 · approved · source: requirements:NFR-004

[security] Sign-in and registration must not leak account details.

An incorrect email or password shows a generic 'invalid credentials' message without saying which field was wrong. Registering with an already-used email is rejected without revealing any other account detail.

### REQ-NFR-005 · approved · source: requirements:NFR-005

[availability] Adding books must still work when the external catalog is down or rate-limited.

When the Google Books catalog is unreachable or rate-limited, the user sees a clear message that lookup is temporarily unavailable and is offered manual entry, so a temporary external outage does not block adding books.

### REQ-NFR-006 · approved · source: requirements:NFR-006

[usability] The app must be comfortably usable on both phone and desktop screens.

The library and the add/edit screens adapt to screen size, staying usable and readable on a mobile viewport without horizontal scrolling, while making use of the wider desktop screen with the same features available.

### REQ-NFR-007 · approved · source: requirements:NFR-007

[scalability] The app must support personal-sized libraries of up to low thousands of books per user.

The app supports individual users each keeping a personal library of up to low thousands of books, matching the low-scale, lightweight nature of the product.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-11

**Capabilities in scope:** Private personal book library, Add a book by entering its details manually, Edit a book's details, Reading status: want to read, currently reading, finished, Filter the library by reading status, Rate a book, Short personal notes or review per book, Remove a book from the library, Responsive desktop and mobile browser layout

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | FastAPI | The server's job here is small and well-defined: sign users in, keep each person's library private, store books/status/ratings/notes, and relay searches to the Google Books API. FastAPI is a lean Python framework that does this with little ceremony, and talking to an external catalog API over the web is squarely what it's good at — a fit for a deliberately minimal product with no deadline pressure to over-build. |
| cloud | Google Cloud | It hosts the whole thing — the website, the FastAPI server and the PostgreSQL database — as managed services, so a free, low-traffic personal app can run cheaply and scale down to near nothing when idle. It also sits naturally alongside the Google Books catalog you're already relying on for book lookups. |
| database | PostgreSQL | Everything you store is naturally tabular and private-per-user: accounts, books, each book's status, rating and personal note. PostgreSQL keeps those relationships straight, enforces that one person's library stays separate from another's, and filtering a list by reading status is a plain, fast query. It comfortably holds many users each with thousands of books. |
| frontend | React | Your reading log is a responsive website that has to feel right on both a phone and a desktop browser — searching a catalog, flipping a book between 'want to read', 'reading' and 'finished', filtering the list, editing notes and ratings. React handles exactly this kind of interactive, list-and-form screen that updates instantly without page reloads, which is what makes a personal library feel quick to tidy up. |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Accounts and Private Library Access

Each person has a private account secured by email and password. A user can register, sign in, sign out, and trust that their book collection is visible only to them. The library is private with no sharing or social features (assumption: email/password login; each account's library is private to that user). Passwords are stored hashed, and sessions expire so an unattended account does not stay open indefinitely.

### US-001: Register an account with email and password

**Priority:** critical

> As a new visitor, I want to create an account using my email address and a password, so that I have a private place to keep my reading log.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the registration page and have not registered before | I submit a valid email address and a password set to <chosen-password> | my account is created, my password is stored hashed (never in plain text), and I am signed in to an empty private library |
| AC-002 | I am on the registration page | I submit an email address that already has an account | registration is rejected and I am told the email is already in use, without revealing any other account detail |
| AC-003 | I am on the registration page | I submit an invalid email format or a password that does not meet the stated minimum requirements | registration is rejected and I see a message explaining what to correct |

### US-002: Sign in to my account

**Priority:** critical

> As a registered user, I want to sign in with my email and password, so that I can reach my own book collection.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have a registered account | I submit my correct email and password | I am signed in and taken to my library |
| AC-005 | I have a registered account | I submit an incorrect email or password | I am not signed in and I see a generic message that the credentials are invalid, without indicating which field was wrong |

### US-003: Sign out and session expiry

**Priority:** high

> As a signed-in user, I want my session to end when I sign out and to expire after a period of inactivity, so that my reading log stays private on shared or unattended devices.

| ID | Given | When | Then |
|---|---|---|---|
| AC-006 | I am signed in | I choose to sign out | my session ends and I must sign in again to reach my library |
| AC-007 | I am signed in and leave the app idle beyond the configured session lifetime | I next try to use a protected part of the app | my session has expired and I am required to sign in again |

### US-004: See only my own library

**Priority:** critical

> As a signed-in user, I want to see and manage only the books in my own account, so that my collection stays private to me.

| ID | Given | When | Then |
|---|---|---|---|
| AC-008 | two separate users each have their own books | one user is signed in and views or requests the library | only that user's own books are returned and the other user's books are never visible (assumption: libraries are private with no sharing or social features) |
| AC-009 | I am not signed in | I attempt to open the library or any book directly | I am redirected to sign in and no book data is shown |

## EPIC-002: Adding Books to the Library

Users build their library in two ways: by searching an online book catalog (by title or ISBN) to auto-fill details such as cover and author, or by entering details manually. Catalog lookup uses the Google Books API (assumption: free, no key required for basic search; configurable via GOOGLE_BOOKS_API_KEY if rate limits require it).

### US-005: Search the online catalog by title or ISBN

**Priority:** high

> As a signed-in user, I want to search an online book catalog by title or ISBN and pick a match, so that a book's details are auto-filled without me typing them.

| ID | Given | When | Then |
|---|---|---|---|
| AC-010 | I am signed in and on the add-book screen | I search by a title or an ISBN | matching results from the Google Books catalog are shown with details such as cover image, title, and author |
| AC-011 | I have search results on screen | I select one result to add | a new book is created in my library pre-filled with the catalog details (cover, title, author) and I can review or adjust them before saving |
| AC-012 | my search matches no books in the catalog | the results return empty | I see a clear 'no results' message and the option to add the book manually instead |

### US-006: Handle catalog lookup being unavailable or rate-limited

**Priority:** medium

> As a signed-in user, I want to still add books when the online catalog cannot be reached, so that a temporary external outage does not block me.

| ID | Given | When | Then |
|---|---|---|---|
| AC-013 | the Google Books catalog is unreachable or returns a rate-limit error | I perform a search | I see a message that catalog lookup is temporarily unavailable and I am offered manual entry (assumption: GOOGLE_BOOKS_API_KEY may be configured to raise rate limits; the key placeholder is <google-books-api-key>) |

### US-007: Add a book by entering details manually

**Priority:** high

> As a signed-in user, I want to add a book by typing its details myself, so that I can log books the catalog does not cover or that I prefer to enter by hand.

| ID | Given | When | Then |
|---|---|---|---|
| AC-014 | I am signed in and on the add-book screen | I enter details such as title and author manually and save | the book is added to my library with the details I entered |
| AC-015 | I am entering a book manually | I try to save without a title | saving is rejected and I am prompted to provide at least a title |

## EPIC-003: Managing Books: Status, Ratings, Notes, Edit and Remove

Once a book is in the library, the user can set its reading status (want to read, currently reading, finished), rate it, write a short personal note or review, edit its details, and remove it. These are the core tracking actions of the reading log; reading-statistics dashboards and yearly goals are deliberately out of scope.

### US-008: Set and change a book's reading status

**Priority:** high

> As a signed-in user, I want to mark each book as want to read, currently reading, or finished, so that I can track where I am with every book.

| ID | Given | When | Then |
|---|---|---|---|
| AC-016 | a book is in my library | I set its reading status to one of want to read, currently reading, or finished | the book's status is saved and shown as the value I selected |
| AC-017 | a newly added book has no status chosen | it is saved | it defaults to 'want to read' until I change it |

### US-009: Filter the library by reading status

**Priority:** high

> As a signed-in user, I want to filter my library by reading status, so that I can focus on one group of books at a time.

| ID | Given | When | Then |
|---|---|---|---|
| AC-018 | my library contains books with different statuses | I filter by a status such as 'currently reading' | only books with that status are shown |
| AC-019 | I have applied a status filter | I clear the filter | all of my books are shown again regardless of status |

### US-010: Rate a book

**Priority:** medium

> As a signed-in user, I want to give a book a personal rating, so that I can remember how much I liked it.

| ID | Given | When | Then |
|---|---|---|---|
| AC-020 | a book is in my library | I set a rating within the allowed range | the rating is saved and displayed on the book |
| AC-021 | a book I have already rated | I change or clear the rating | the updated rating (or no rating) is saved and shown |

### US-011: Write a short personal note or review

**Priority:** medium

> As a signed-in user, I want to write a short note or review on a book, so that I can record my own thoughts about it.

| ID | Given | When | Then |
|---|---|---|---|
| AC-022 | a book is in my library | I write a short note or review and save | the note is stored privately against that book and shown when I view it |
| AC-023 | a book with an existing note | I edit or delete the note and save | the updated note (or empty note) is stored and displayed |

### US-012: Edit a book's details

**Priority:** high

> As a signed-in user, I want to edit the details of any book in my library, so that I can correct or complete information whether it was auto-filled or entered manually.

| ID | Given | When | Then |
|---|---|---|---|
| AC-024 | a book is in my library | I change details such as title or author and save | the updated details are stored and shown |
| AC-025 | I am editing a book | I clear the title and try to save | saving is rejected and I am prompted to keep at least a title |

### US-013: Remove a book from the library

**Priority:** medium

> As a signed-in user, I want to remove a book from my library, so that I can get rid of entries I no longer want.

| ID | Given | When | Then |
|---|---|---|---|
| AC-026 | a book is in my library | I remove it and confirm | the book, along with its status, rating, and note, is deleted from my library and no longer appears |
| AC-027 | I choose to remove a book | I am asked to confirm and cancel instead | the book remains unchanged in my library |

## EPIC-004: Responsive Web Experience

The product is a responsive website that works on desktop and mobile browsers (assumption: responsive web app only, no native mobile app). There are no payments, plans, or billing — the app is free to use (assumption).

### US-014: Use the app on desktop and mobile browsers

**Priority:** high

> As a user, I want the app to adapt to my screen size, so that I can manage my reading log comfortably on a phone or a computer.

| ID | Given | When | Then |
|---|---|---|---|
| AC-028 | I open the app on a mobile-sized browser viewport | I view my library and the add/edit screens | the layout adapts to the small screen with controls remaining usable and readable without horizontal scrolling |
| AC-029 | I open the app on a desktop-sized browser viewport | I view the same screens | the layout makes use of the wider screen while keeping the same features available |

### US-015: Free to use with no payment barriers

**Priority:** low

> As a user, I want to use every feature without any payment, so that I can keep my reading log at no cost.

| ID | Given | When | Then |
|---|---|---|---|
| AC-030 | I am a registered user | I use any feature of the app | I am never asked for payment, a subscription, or billing details (assumption: the product is free to use with no payments, plans, or billing) |
<!-- sdlc:auto:end epics -->
