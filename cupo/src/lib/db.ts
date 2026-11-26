import postgres from "postgres";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set. Copy .env.example to .env.local.");
}

declare global {
  // eslint-disable-next-line no-var
  var __cupo_sql: ReturnType<typeof postgres> | undefined;
}

export const sql =
  globalThis.__cupo_sql ??
  postgres(connectionString, {
    max: 5,
    idle_timeout: 20,
    connect_timeout: 10,
    prepare: false, // required for pooled connections (Neon, Supabase)
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.__cupo_sql = sql;
}
