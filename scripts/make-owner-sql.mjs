// Prints an INSERT statement for the one leader account (the "owner").
// Usage:  node scripts/make-owner-sql.mjs "leader@example.com" "Bishop Reyes" "a-long-unique-password"
// Paste the printed SQL into Vercel -> Storage -> your database -> Query.
// The password is hashed with bcrypt here; only the hash goes into the database.
import bcrypt from 'bcryptjs';

const [email, name, password] = process.argv.slice(2);

if (!email || !name || !password) {
  console.error('Usage: node scripts/make-owner-sql.mjs "<email>" "<name>" "<password>"');
  process.exit(1);
}
if (password.length < 8) {
  console.error('Please use a password with at least 8 characters.');
  process.exit(1);
}

const quote = (value) => `'${String(value).replaceAll("'", "''")}'`;
const hash = bcrypt.hashSync(password, 12);

console.log(`INSERT INTO users (email, name, password_hash)
VALUES (${quote(email)}, ${quote(name)}, ${quote(hash)})
ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, password_hash = EXCLUDED.password_hash;`);
