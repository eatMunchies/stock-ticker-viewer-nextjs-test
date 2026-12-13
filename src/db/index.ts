import { mkdirSync } from "node:fs";
import { createClient, type Client } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";
import { projectClientHmrChunkNamesSubscribe } from "next/dist/build/swc/generated-native";

const url = process.env.DATABASE_URL ?? "file:./data/bearable.db";
if (url.startsWith("file:")) mkdirSync("./data", { recursive: true });

// reuse one connection isntead of many when next reruns modules on every save when runngin dev
const globalForDb = globalThis as unknown as { libsql?: Client };
const client = globalForDb.libsql ?? createClient({ url });
if (process.env.NODE_ENV !== "production") globalForDb.libsql = client;

export const db = drizzle({ client, schema });
