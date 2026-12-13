

export const NA = "N/A";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 });
const pct2 = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const dateFmt = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

type Num = number | null | undefined;

export const formatPrice = (n: Num) => (n == null ? NA : usd.format(n));        // $338.65
export const formatVolume = (n: Num) => (n == null ? NA : compact.format(n));   // 41.33M
export const formatMarketCap = (n: Num) => (n == null ? NA : `$${compact.format(n)}`); // $3.2T
export const formatPctAbs = (n: number) => `${pct2.format(Math.abs(n))}%`;      // 4.68%

export const formatDate = (iso: string) => dateFmt.format(new Date(`${iso}T00:00:00Z`));

export const orNA = (v: string | null | undefined) => (v && v.trim() ? v : NA);