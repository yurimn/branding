import "server-only";
import { createClient, type Client } from "@libsql/client";
import { mkdirSync } from "node:fs";
import path from "node:path";

export type VisitorCounts = { total: number; today: number };
let client: Client | undefined;
let initialized: Promise<void> | undefined;

function getClient() {
  if (client) return client;
  let url = process.env.VISITOR_DATABASE_URL;
  if (!url) {
    if (process.env.VERCEL)
      throw new Error("VISITOR_DATABASE_URL is required on Vercel");
    const directory = path.join(process.cwd(), ".data");
    mkdirSync(directory, { recursive: true });
    url = `file:${path.join(directory, "visitors.db")}`;
  }
  if (process.env.VERCEL && url.startsWith("file:"))
    throw new Error("A remote visitor database is required on Vercel");
  client = createClient({
    url,
    authToken: process.env.VISITOR_DATABASE_AUTH_TOKEN,
  });
  return client;
}
async function database() {
  const db = getClient();
  if (!initialized)
    initialized = db
      .batch(
        [
          "CREATE TABLE IF NOT EXISTS visitors (id TEXT PRIMARY KEY, first_seen TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)",
          "CREATE TABLE IF NOT EXISTS visitor_days (day TEXT NOT NULL, visitor_id TEXT NOT NULL REFERENCES visitors(id), PRIMARY KEY(day, visitor_id))",
        ],
        "write",
      )
      .then(() => undefined)
      .catch((error) => {
        initialized = undefined;
        throw error;
      });
  await initialized;
  return db;
}
function seoulDate() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
export async function getVisitorCounts(): Promise<VisitorCounts> {
  const db = await database();
  const result = await db.execute({
    sql: "SELECT (SELECT COUNT(*) FROM visitors) AS total, (SELECT COUNT(*) FROM visitor_days WHERE day = ?) AS today",
    args: [seoulDate()],
  });
  return {
    total: Number(result.rows[0].total),
    today: Number(result.rows[0].today),
  };
}
export async function recordVisitor(id: string): Promise<VisitorCounts> {
  const db = await database();
  await db.batch(
    [
      { sql: "INSERT OR IGNORE INTO visitors(id) VALUES (?)", args: [id] },
      {
        sql: "INSERT OR IGNORE INTO visitor_days(day, visitor_id) VALUES (?, ?)",
        args: [seoulDate(), id],
      },
    ],
    "write",
  );
  return getVisitorCounts();
}
