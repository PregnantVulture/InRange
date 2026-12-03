import { createClient } from '@libsql/client';

// Use DATABASE_URL and DATABASE_AUTH_TOKEN from env vars
const db = createClient({
  url: process.env.DATABASE_URL,
  authToken: process.env.DATABASE_AUTH_TOKEN,
});

export default db;