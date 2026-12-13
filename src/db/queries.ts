import { TICKERS } from "@/lib/tickers";
import type { CompanyInfo, PricePoint, StockDetail, StockSummary } from "@/types/stock";
import { db } from "@/db";
import { companies, logos } from "@/db/schema";
import { eq, inArray, sql } from "drizzle-orm";

const pctChange = (close: number, prev: number | null) => 
    prev ? ((close - prev) / prev) * 100 : null;

export function findTicker(symbol : string) {
    const upper = symbol.toUpperCase();
    return TICKERS.find((t) => t.symbol === upper) ?? null;
}

export async function getStockList(): Promise<StockSummary[]> {
    const symbols = TICKERS.map((t) => t.symbol);

    const latest = await db.all<{
        symbol: string;
        date: string;
        close: number;
        prev_close: number | null;
    }>(sql`
        with ranked AS (
          select symbol, date, close,
            lag(close) over (partition by symbol order by date) as prev_close,
            row_number() over (partition by symbol order by date desc) as rn
          from daily_prices
        )
        select symbol, date, close, prev_close from ranked where rn = 1
    `);

    const companyRows = await db
        .select({ symbol: companies.symbol, name: companies.name, exchange: companies.exchange })
        .from(companies)
        .where(inArray(companies.symbol, symbols));

    const logoRows = await db
        .select({ symbol: logos.symbol })
        .from(logos)
        .where(inArray(logos.symbol, symbols));
    
    // lookup maps to make merge easier
    const priceBy = new Map(latest.map((r) => [r.symbol, r]));
    const companyBy = new Map(companyRows.map((r) => [r.symbol, r]));
    const logoSet = new Set(logoRows.map((r) => r.symbol));

    // keep the order defined in tickers.ts
    return TICKERS.map(({ symbol, name }) => {
        const p = priceBy.get(symbol);
        const c = companyBy.get(symbol);
        return {
            symbol,
            name: c?.name ?? name,
            exchange: c?.exchange ?? null,
            latestClose: p?.close ?? null,
            changePct: p ? pctChange(p.close, p.prev_close) : null,
            asOf: p?.date ?? null,
            hasLogo: logoSet.has(symbol),
        };
    });    
}

export async function getStockDetail(rawSymbol: string): Promise<StockDetail | null> {
    const ticker = findTicker(rawSymbol);
    if (!ticker) return null;
    const { symbol } = ticker;

    const company = await db
        .select()
        .from(companies)
        .where(eq(companies.symbol, symbol))
        .get();
    
        const priceRows = await db.all<{
            date: string; open: number; high: number; low: number;
            close: number; volume: number; prev_close: number | null;
        }>(sql`
            select date, open, high, low, close, volume,
                lag(close) over (order by date) as prev_close  
            from daily_prices
            where symbol = ${symbol}
            order by date desc
    `);
    
    const logo = await db
        .select({ symbol: logos.symbol })
        .from(logos)
        .where(eq(logos.symbol, symbol))
        .get();

    const info: CompanyInfo = {
        symbol,
        assetType: company?.assetType ?? null,
        name: company?.name ?? ticker.name,
        description: company?.description ?? null,
        exchange: company?.exchange ?? null,
        sector: company?.sector ?? null,
        industry: company?.industry ?? null,
        marketCap: company?.marketCap ?? null,
        source: company?.source ?? null,
    };

    const prices: PricePoint[] = priceRows.map(({ prev_close, ...row }) => ({
        ...row,
        changePct: pctChange(row.close, prev_close),
    }));

    return { company: info, prices, hasLogo: !!logo };
}

