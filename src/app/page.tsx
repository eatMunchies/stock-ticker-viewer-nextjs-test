import { HomeStocks } from "@/components/stocks/HomeStocks";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <h1 className="text-3xl font-semibold sm:text-4xl">Bearably Bullish</h1>
        <p className="max-w-prose text-muted">Look at daily prices for the Bearable Index.</p>
      </section>

      <HomeStocks />
    </div>
  );
}
