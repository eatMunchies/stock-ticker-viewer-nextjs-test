// sync stock script

import { eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db";
import { companies, dailyPrices, priceSyncs, logos } from "@/db/schema";
import { toCompanyRow, toPriceRows, listingToCompanyRow, parseListingCsv } from "@/db/mappers";
import { fetchListingStatus, AlphaVantageError, fetchDailySeries, fetchCompanyLogo, downloadLogoSvg, fetchOverview } from "@/lib/alphavantage";
import { TICKERS } from "@/lib/tickers";

const HOUR = 60 * 60 * 1000;
const OVERVIEW_TTL = 7 * 24 * HOUR; // company info rarely changes
const PRICES_TTL = 12 * HOUR;

const isFresh = (fetchedAt: Date | undefined, ttl: number) =>
  !!fetchedAt && Date.now() - fetchedAt.getTime() < ttl;

export async function syncPrices(symbol: string, force = false) {
  const sync = await db.select().from(priceSyncs).where(eq(priceSyncs.symbol, symbol)).get();
  if (!force && isFresh(sync?.fetchedAt, PRICES_TTL)) return;

  const raw = await fetchDailySeries(symbol);
  const rows = toPriceRows(symbol, raw);
  const lastRefreshed = raw["Meta Data"]["3. Last Refreshed"];

  await db.transaction(async (tx) => {
    await tx
      .insert(dailyPrices)
      .values(rows)
      .onConflictDoUpdate({
        target: [dailyPrices.symbol, dailyPrices.date],
        set: {
          open: sql`excluded.open`,
          high: sql`excluded.high`,
          low: sql`excluded.low`,
          close: sql`excluded.close`,
          volume: sql`excluded.volume`,
        },
      });
    await tx
      .insert(priceSyncs)
      .values({ symbol, lastRefreshed, fetchedAt: new Date() })
      .onConflictDoUpdate({
        target: priceSyncs.symbol,
        set: { lastRefreshed, fetchedAt: new Date() },
      });
  });
  console.log(`[sync] ${symbol}: ${rows.length} daily prices saved`);
}

export async function syncListing() {
  const symbols = TICKERS.map((t) => t.symbol);
  const have = await db
    .select({ symbol: companies.symbol })
    .from(companies)
    .where(inArray(companies.symbol, symbols));
  if (have.length === symbols.length) return;

  const wanted = new Set(symbols);
  const csv = await fetchListingStatus();
  const rows = parseListingCsv(csv)
    .filter((r) => wanted.has(r.symbol))
    .map(listingToCompanyRow);

  if (rows.length === 0) {
    throw new AlphaVantageError(
      `LISTING_STATUS returned no matching rows. Response starts with: ${csv.slice(0, 200)}`,
      "api",
    );
  }

  // never overwrite a richer row with listing data
  if (rows.length) await db.insert(companies).values(rows).onConflictDoNothing();
  console.log(`[sync] listing: ${rows.length}/${symbols.length} companies saved`);
}

export async function syncOverview(symbol: string, force = false) {
  const existing = await db
    .select({ fetchedAt: companies.fetchedAt, source: companies.source })
    .from(companies)
    .where(eq(companies.symbol, symbol))
    .get();
  if (!force && existing?.source === "overview" && isFresh(existing.fetchedAt, OVERVIEW_TTL)) return;

  const row = toCompanyRow(await fetchOverview(symbol));
  await db.insert(companies).values(row).onConflictDoUpdate({ target: companies.symbol, set: row });
  console.log(`[sync] ${symbol}: overview saved`);
}


export async function syncLogo(symbol: string, force = false) {
  const existing = await db
    .select({ symbol: logos.symbol })
    .from(logos)
    .where(eq(logos.symbol, symbol))
    .get();
  if (existing && !force) return; // logos basically never change

  const raw = await fetchCompanyLogo(symbol);
  const svg = raw.logo_url_svg ? await downloadLogoSvg(raw.logo_url_svg) : null;
  const row = {
    symbol,
    pngUrl: raw.logo_url_png ?? null,
    svgUrl: raw.logo_url_svg ?? null,
    svg,
    fetchedAt: new Date(),
  };
  await db.insert(logos).values(row).onConflictDoUpdate({ target: logos.symbol, set: row });
  console.log(`[sync] ${symbol}: logo saved${svg ? "" : " (URL only)"}`);
}

const PREMIUM = process.env.ALPHAVANTAGE_PREMIUM === "true";

const PHASES = [
  { name: "prices", run: syncPrices },
  ...(PREMIUM ? [{ name: "overview", run: syncOverview }] : []),
  { name: "logo", run: syncLogo },
];

export async function syncAllStocks() {
  console.log(`[sync] starting for ${TICKERS.length} tickers`);
  try {
    await syncListing();
  } catch (err) {
    if (err instanceof AlphaVantageError && ["rate_limit", "config"].includes(err.kind)) {
      console.warn(`[sync] stopping: ${err.message}`);
      return;
    }
    console.error("[sync] listing failed:", err);
  }
  for (const phase of PHASES) {
    for (const { symbol } of TICKERS) {
      try {
        await phase.run(symbol);
      } catch (err) {
        if (err instanceof AlphaVantageError) {
          if (err.kind === "rate_limit" || err.kind === "config") {
            console.warn(`[sync] stopping: ${err.message}`);
            return; // nothing else will succeed today
          }
          if (err.kind === "premium") {
            console.warn(`[sync] ${phase.name} requires a premium key, skipping that phase`);
            break; // move on to the next phase
          }
        }
        console.error(`[sync] ${symbol} ${phase.name} failed:`, err);
      }
    }
  }
  console.log("[sync] done");
}
