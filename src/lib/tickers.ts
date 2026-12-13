// we need this because alphavantage doesnt provide a way to grab ANY ticker, we have to know the tickers we want and query for them

export type Ticker = { symbol: string; name: string }

export const TICKERS: Ticker[] = [
  { symbol: "ANT",   name: "Anthropic" },
  { symbol: "SPCX",  name: "SpaceX" },
  { symbol: "AAPL",  name: "Apple" },
  { symbol: "MSFT",  name: "Microsoft" },
  { symbol: "GOOGL", name: "Alphabet" },
  { symbol: "META",  name: "Meta Platforms" },
  { symbol: "AMZN",  name: "Amazon" },
  { symbol: "AMD",   name: "AMD" },
  { symbol: "NFLX",  name: "Netflix" },
  { symbol: "MU",    name: "Micron" },
  { symbol: "NVDA",  name: "NVIDIA" },
  { symbol: "JPM",   name: "JPMorgan Chase" },
  { symbol: "INTC",  name: "Intel" },
  { symbol: "BRK-B", name: "Berkshire Hathaway (B)" },
  { symbol: "TSLA",  name: "Tesla" },
  { symbol: "V",     name: "Visa" },
  { symbol: "KO",    name: "Coca-Cola" },
  { symbol: "NKE",   name: "Nike" },
  { symbol: "DIS",   name: "Walt Disney" },
];

export function findTicker(symbol : string) {
    const upper = symbol.toUpperCase();
    return TICKERS.find((t) => t.symbol === upper) ?? null;
}
