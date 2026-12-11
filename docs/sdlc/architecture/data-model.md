# Data Model

<!-- sdlc:auto:start entities -->
### users

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| email | varchar(320) unique citext | False | — | False |
| password_hash | varchar(255) | False | — | False |
| email_verified | boolean | False | — | False |
| created_at | timestamptz | False | — | False |

### sessions

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| user_id | uuid | False | users.id | False |
| token_hash | varchar(255) unique | False | — | False |
| expires_at | timestamptz | False | — | False |
| revoked_at | timestamptz | False | — | True |
| created_at | timestamptz | False | — | False |

### email_tokens

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| user_id | uuid | False | users.id | False |
| token_hash | varchar(255) unique | False | — | False |
| purpose | varchar(20) | False | — | False |
| expires_at | timestamptz | False | — | False |
| used_at | timestamptz | False | — | True |

### books

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| owner_id | uuid | False | users.id | False |
| title | varchar(500) | False | — | False |
| author | varchar(500) | False | — | True |
| isbn | varchar(20) | False | — | True |
| cover_url | text | False | — | True |
| status | varchar(20) default want_to_read | False | — | False |
| rating | smallint | False | — | True |
| note | text | False | — | True |
| created_at | timestamptz | False | — | False |
| updated_at | timestamptz | False | — | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
| Source | Target | Type |
|---|---|---|
| users | sessions | one-to-many |
| users | email_tokens | one-to-many |
| users | books | one-to-many |
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  users {
    uuid id PK
    varchar_320__unique_citext email
    varchar_255_ password_hash
    boolean email_verified
    timestamptz created_at
  }
  sessions {
    uuid id PK
    uuid user_id FK
    varchar_255__unique token_hash
    timestamptz expires_at
    timestamptz revoked_at
    timestamptz created_at
  }
  email_tokens {
    uuid id PK
    uuid user_id FK
    varchar_255__unique token_hash
    varchar_20_ purpose
    timestamptz expires_at
    timestamptz used_at
  }
  books {
    uuid id PK
    uuid owner_id FK
    varchar_500_ title
    varchar_500_ author
    varchar_20_ isbn
    text cover_url
    varchar_20__default_want_to_read status
    smallint rating
    text note
    timestamptz created_at
    timestamptz updated_at
  }
  users ||--o{ sessions : "one-to-many"
  users ||--o{ email_tokens : "one-to-many"
  users ||--o{ books : "one-to-many"
```
<!-- sdlc:auto:end er-diagram -->
