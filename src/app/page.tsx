import { HomeStocks } from "@/components/stocks/HomeStocks";
import { TICKERS } from "@/lib/tickers";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <h1 className="text-3xl font-semibold sm:text-4xl">Markets, but bearable.</h1>
        <p className="max-w-prose text-muted">
          Daily prices for {TICKERS.length} stocks. Pick one to see its company profile and
          price history.
        </p>
      </section>

      <HomeStocks />
    </div>
  );
}