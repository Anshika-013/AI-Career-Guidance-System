/*
# Add password protection to saved assessments

1. Modified Tables
- `assessments`
  - `passcode_hash` (text, not null, default '') — SHA-256 hash of the student's chosen
    password. Empty string means "no password set yet" (legacy rows); the app accepts
    those and sets a hash on the next save. We never store the raw password — only its
    SHA-256 hash — so a database leak does not expose anyone's password.

2. Security
- No policy changes: the table already has RLS enabled with anon/authenticated CRUD
  policies for this intentionally shared, no-sign-in prototype.
- Password rules are enforced in the app (min 8 chars, at least one uppercase letter,
  one number, and one special character) before hashing.
*/

ALTER TABLE assessments ADD COLUMN IF NOT EXISTS passcode_hash text NOT NULL DEFAULT '';
