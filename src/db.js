import { Pool } from "pg";
import "dotenv/config";

let pool;

/**
 * We use a global variable to ensure the pool is not re-initialized
 * multiple times during development with Fast Refresh.
 */

if (process.env.NODE_ENV === "production") {
  pool = new Pool({
    user: "socity",
    host: "localhost",
    database: "socity_db",
    password: "SocityPassword#123",
    port: 5432,
    ssl: { rejectUnauthorized: false }, // Common requirement for production
  });
} else {
  // In development, use a global variable so the pool survives HMR
  if (!global.pgPool) {
    global.pgPool = new Pool({
      user: "socity",
      host: "localhost",
      database: "socity_db",
      password: "SocityPassword#123",
      port: 5432,
    });
  }
  pool = global.pgPool;
}

export default pool;
