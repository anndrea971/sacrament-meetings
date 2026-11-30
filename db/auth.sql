-- Run this once in Vercel -> Storage -> your database -> Query.
-- It only creates the table. Do NOT put a real password in this file:
-- generate your own INSERT statement with "node scripts/make-owner-sql.mjs" (see README steps).
CREATE TABLE IF NOT EXISTS users (
  id            SERIAL        PRIMARY KEY,
  email         VARCHAR(255)  NOT NULL UNIQUE,
  name          VARCHAR(255)  NOT NULL,
  password_hash TEXT          NOT NULL
);
