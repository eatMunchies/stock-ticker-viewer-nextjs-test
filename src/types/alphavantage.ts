// types for parsing alphavantage api data

export type RawOverview = {
    Symbol: string;
    AssetType: string;
    Name: string;
    Description: string;
    Exchange: string;
    Currency: string;
    Country: string;
    Sectory: string;
    Industry: string;
    OfficialSite?: string;
    MarketCapitalization: string;
    EBITDA: string;
    PERatio: string;
    ProfitMargin: string;
    "52WeekHigh": string,
    "52WeekLow": string;
    "50DayMovingAverage": string;
    "200DayMovingAverage": string;
    DividendDate: string;
    ExDividendDate: string;
    DividendPerShare: string;
    DividendYield: string;
    [key: string]: string | undefined; // the rest
}

export type RawDailyBar = {
    "1. open": string;
    "2. high": string;
    "3. low": string;
    "4. close": string;
    "5. volume": string;
}

export type RawDailySeries = {
    "Meta Data": {
        "1. Information": string;
        "2. Symbol": string;
        "3. Last Refreshed": string;
        "4. Output Size": string;
        "5. Time Zone": string;
    };
    "Time Series (Daily)": Record<string, RawDailyBar>; 
}

export type RawCompanyLogo = {
    symbol: string;
    logo_url_png?: string;
    logo_url_svg?: string;
};