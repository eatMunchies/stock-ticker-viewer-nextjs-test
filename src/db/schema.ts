import { sqliteTable, text, integer, real, primaryKey } from "drizzle-orm/sqlite-core";
import type { RawOverview } from "@/types/alphavantage";

//TODO: Add company logos (svg / png, what type?)
//Note: symbol is FK for companies and prices but not officially in case daily prices load in before companies for some reason

// Company
export const companies = sqliteTable("companies", {
    symbol: text("symbol").primaryKey(),
    assetType: text("asset_type"),
    name: text("name"),
    description: text("description"),
    exchange: text("exchange"),
    currency: text("currency"),
    country: text("country"),
    sector: text("sector"),
    industry: text("industry"),
    marketCap: integer("market_cap"),
    peRatio: real("pe_ratio"),
    dividendYield: real("dividend_yield"),
    week52High: real("week_52_high"),
    week52Low: real("week_52_low"),
    officialSite: text("official_site"),
    raw: text("raw", { mode: "json" }).$type<RawOverview>(),
    source: text("source", { enum: ["overview", "listing"] }).notNull().default("overview"),
    fetchedAt: integer("fetched_at", { mode: "timestamp" }).notNull(),
});

// daily price
export const dailyPrices = sqliteTable(
    "daily_prices",
    {
        symbol: text("symbol").notNull(),
        date: text("date").notNull(),
        open: real("open").notNull(),
        high: real("high").notNull(),
        low: real("low").notNull(),
        close: real("close").notNull(),
        volume: integer("volume").notNull(),
    },
    (t) => [primaryKey({ columns: [t.symbol, t.date] })],
);

export const logos = sqliteTable("logos", {
    symbol: text("symbol").primaryKey(),
    pngUrl: text("png_url"),
    svgUrl: text("svg_url"),
    svg: text("svg"),
    fetchedAt: integer("fetched_at", { mode: "timestamp" }).notNull(),
});

export const priceSyncs = sqliteTable("price_syncs", {
    symbol: text("symbol").primaryKey(),
    lastRefreshed: text("last_refreshed").notNull(),
    fetchedAt: integer("fetched_at", { mode: "timestamp" }).notNull(),
});

export const apiUsage = sqliteTable("api_usage", {
    day: text("day").primaryKey(),
    calls: integer("calls").notNull().default(0),
});

export type Company = typeof companies.$inferSelect;
export type NewCompany = typeof companies.$inferInsert;
export type DailyPrice = typeof dailyPrices.$inferSelect;
export type NewDailyPrice = typeof dailyPrices.$inferInsert;
export type Logo = typeof logos.$inferSelect;