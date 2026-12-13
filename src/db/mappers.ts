import type { RawDailySeries, RawOverview } from "@/types/alphavantage";
import type { NewCompany, NewDailyPrice } from "./schema";

// AlphaVantage uses "None", "-", or "" for missing values → store null
const text = (v?: string) => (!v || v === "None" || v === "-" ? null : v);
const num = (v?: string) => {
  const t = text(v);
  if (t === null) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
};

export function toCompanyRow(raw: RawOverview): NewCompany {
  return {
    symbol: raw.Symbol,
    assetType: text(raw.AssetType),
    name: text(raw.Name),
    description: text(raw.Description),
    exchange: text(raw.Exchange),
    currency: text(raw.Currency),
    country: text(raw.Country),
    sector: text(raw.Sector),
    industry: text(raw.Industry),
    marketCap: num(raw.MarketCapitalization),
    peRatio: num(raw.PERatio),
    dividendYield: num(raw.DividendYield),
    week52High: num(raw["52WeekHigh"]),
    week52Low: num(raw["52WeekLow"]),
    officialSite: text(raw.OfficialSite),
    raw,
    fetchedAt: new Date(),
  };
}

export function toPriceRows(symbol: string, raw: RawDailySeries): NewDailyPrice[] {
  return Object.entries(raw["Time Series (Daily)"]).map(([date, bar]) => ({
    symbol,
    date,
    open: Number(bar["1. open"]),
    high: Number(bar["2. high"]),
    low: Number(bar["3. low"]),
    close: Number(bar["4. close"]),
    volume: Number(bar["5. volume"]),
  }));
}

// csv parsing

function splitCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let quoted = false;
  for (const ch of line) {
    if (ch === '"') quoted = !quoted;
    else if (ch === "," && !quoted) { out.push(cur); cur = ""; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}

export function parseListingCsv(csv: string): ListingRow[] {
  const [header, ...lines] = csv.trim().split(/\r?\n/);
  const cols = splitCsvLine(header);
  const idx = (k: string) => cols.indexOf(k);
  return lines.map((line) => {
    const v = splitCsvLine(line);
    return {
      symbol: v[idx("symbol")],
      name: v[idx("name")],
      exchange: v[idx("exchange")],
      assetType: v[idx("assetType")],
    };
  });
}

export function listingToCompanyRow(l: ListingRow): NewCompany {
  return {
    symbol: l.symbol,
    name: text(l.name),
    exchange: text(l.exchange),
    assetType: text(l.assetType),
    source: "listing",
    fetchedAt: new Date(),
  };
}

export type ListingRow = { symbol: string; name: string; exchange: string; assetType: string };