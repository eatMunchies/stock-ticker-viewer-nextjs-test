import { sql } from "drizzle-orm";
import { db } from "@/db";
import { apiUsage } from "@/db/schema";
import type { RawDailySeries, RawOverview, RawCompanyLogo } from "@/types/alphavantage";
import { createHash } from "node:crypto";

const BASE_URL = "https://www.alphavantage.co/query"
const DAILY_LIMIT = 25;
const MIN_GAP_MS = 12_000; // prevent rate limiting

export type AlphaVantageErrorKind = "config" | "http" | "rate_limit"| "api" | "not_found" | "premium";

export class AlphaVantageError extends Error {
    constructor(message: string, public kind: AlphaVantageErrorKind) {
        super(message);
        this.name = "AlphaVantageError";
    }
}

// calls run one at a time, min gap ms apart
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
let queue: Promise<unknown> = Promise.resolve();

function throttled<T>(fn: () => Promise<T>): Promise<T> {
    const run = queue.then(fn);
    queue = run.then(() => sleep(MIN_GAP_MS), () => sleep(MIN_GAP_MS));
    return run;
}

// budget for the api measyred
// "YYYY-MM-DD:<first 8 chars of sha256(key)>". One usage counter per key per day
function budgetBucket(apiKey: string) {
  const day = new Date().toISOString().slice(0, 10);
  const keyId = createHash("sha256").update(apiKey).digest("hex").slice(0, 8);
  return `${day}:${keyId}`;
}

async function recordCall(apiKey: string) {
  const bucket = budgetBucket(apiKey);
  const [row] = await db
    .insert(apiUsage)
    .values({ day: bucket, calls: 1 })
    .onConflictDoUpdate({ target: apiUsage.day, set: { calls: sql`${apiUsage.calls} + 1` } })
    .returning({ calls: apiUsage.calls });

  if (row.calls > DAILY_LIMIT) {
    console.warn(
      `[alphavantage] call #${row.calls} today for this key; the free limit (${DAILY_LIMIT}) is probably reached, sending anyway`,
    );
  }
}

async function call<T>(params: Record<string, string>, format: "json" | "csv" = "json"): Promise<T> {
    const apiKey = process.env.ALPHAVANTAGE_API_KEY;
    if (!apiKey) throw new AlphaVantageError("ALPHAVANTAGE_API_KEY is not set", "config");

    return throttled(async () => {
        await recordCall(apiKey);

        const url = new URL(BASE_URL);
        for (const [k, v] of Object.entries({ ...params, apikey: apiKey })) {
            url.searchParams.set(k, v);
        }

        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) throw new AlphaVantageError(`HTTP ${res.status}`, "http");
        
        const body = await res.text();
        const json = body.trimStart().startsWith("{") ? JSON.parse(body) : null;

        if (json) {
            const info: string | undefined = json["Information"] ?? json["Note"];
            if (info) {
                const safe = info.replaceAll(apiKey, "***"); // AlphaVantage echoes the key back
                const kind: AlphaVantageErrorKind =
                /rate limit|requests per (day|minute)|spreading out/i.test(info) ? "rate_limit"
                : /premium/i.test(info) ? "premium"
                : "api";
                throw new AlphaVantageError(`${kind}: ${safe}`, kind);
            }
            if (json["Error Message"]) throw new AlphaVantageError(json["Error Message"], "api");

            if (Object.keys(json).length === 0) {
                throw new AlphaVantageError("rate_limit: empty {} response (daily limit likely reached)", "rate_limit");
            }
        }

        if (format === "csv") return body as T;
        if (!json) throw new AlphaVantageError("Unexpected non-JSON response", "api");
        return json as T;
        });
}

export async function fetchOverview(symbol: string): Promise<RawOverview> {
    const data = await call<Partial<RawOverview>>({ function: "OVERVIEW", symbol });
    if (!data.Symbol) throw new AlphaVantageError(`No overview for ${symbol}`, "not_found");
    return data as RawOverview;
}

export function fetchListingStatus(): Promise<string> {
  return call<string>({ function: "LISTING_STATUS" }, "csv");
}


export async function fetchDailySeries(symbol: string): Promise<RawDailySeries> {
    const data = await call<RawDailySeries>({
        function: "TIME_SERIES_DAILY",
        symbol,
        outputsize: "compact" // free only
    });
    if (!data["Time Series (Daily)"]) {
        throw new AlphaVantageError(`No prices for ${symbol}`, "not_found");
    }
    return data;
}

export async function fetchCompanyLogo(symbol: string): Promise<RawCompanyLogo> {
  const data = await call<RawCompanyLogo>({ function: "COMPANY_LOGO", symbol });
  if (!data.logo_url_svg && !data.logo_url_png) {
    throw new AlphaVantageError(`No logo for ${symbol}`, "not_found");
  }
  return data;
}

export async function downloadLogoSvg(url: string): Promise<string | null> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok || !res.headers.get("content-type")?.includes("svg")) return null;
  const svg = await res.text();
  return svg.length < 200_000 ? svg : null; // guard against anything huge
}