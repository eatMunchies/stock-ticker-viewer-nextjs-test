

export type StockSummary = {
    symbol: string;
    name: string;
    exchange: string | null;
    latestClose: number | null;
    changePct: number | null; // vs previous trading day
    asOf: string | null; // latest close
    hasLogo: boolean;
}

export type CompanyInfo = {
    symbol: string;
    assetType: string | null;
    name: string | null;
    description: string | null;
    exchange: string | null;
    sector: string | null;
    industry: string | null;
    source: "overview" | "listing" | null;
    marketCap: number | null;
}

export type PricePoint = {
    date: string;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
    changePct: number | null;
}

// for /api/stocks/[symbol]
export type StockDetail = {
    company: CompanyInfo;
    prices: PricePoint[];
    hasLogo: boolean;
}