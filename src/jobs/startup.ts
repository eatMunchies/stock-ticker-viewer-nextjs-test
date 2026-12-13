// run migrations to setup the sqlite db on startup, then sync stocks to the db once they are applied

import { migrate } from "drizzle-orm/libsql/migrator";
import { db } from "@/db";
import { syncAllStocks } from "./sync-stocks";

const g = globalThis as unknown as { bearableStarted?: boolean };

export async function runStartupJob() {
  if (g.bearableStarted) return; // guard against running twice in dev
  g.bearableStarted = true;

  await migrate(db, { migrationsFolder: "drizzle" })
  console.log("[startup] database ready");

  if (!process.env.ALPHAVANTAGE_API_KEY) {
    console.warn("[startup] ALPHAVANTAGE_API_KEY missing, skipping sync");
    return;
  }

  // the server starts accepting requests while this runs in the background
  void syncAllStocks().catch((err) => console.error("[sync] crashed:", err));
}