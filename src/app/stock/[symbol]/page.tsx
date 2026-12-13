import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { StockDetailSkeleton } from "@/components/stocks/StockDetailSkeleton";
import { StockDetailView } from "@/components/stocks/StockDetailView";
import { TICKERS, findTicker } from "@/lib/tickers";

// Prerender a page for each of our tickers at build time
export function generateStaticParams() {
  return TICKERS.map(({ symbol }) => ({ symbol }));
}

export async function generateMetadata({
  params,
}: PageProps<"/stock/[symbol]">): Promise<Metadata> {
  const { symbol } = await params;
  const ticker = findTicker(symbol);
  return { title: ticker ? `${ticker.symbol} (${ticker.name})` : "Stock not found" };
}

export default function StockPage({ params }: PageProps<"/stock/[symbol]">) {
  // Cache Components: await params *inside* Suspense so the shell can prerender
  return (
    <Suspense fallback={<StockDetailSkeleton />}>
      <ResolvedStock params={params} />
    </Suspense>
  );
}

async function ResolvedStock({ params }: Pick<PageProps<"/stock/[symbol]">, "params">) {
  const { symbol } = await params;
  const ticker = findTicker(symbol);
  if (!ticker) notFound(); // renders ./not-found.tsx

  return <StockDetailView symbol={ticker.symbol} />;
}

