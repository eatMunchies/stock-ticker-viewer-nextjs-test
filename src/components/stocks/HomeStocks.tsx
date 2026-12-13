"use client";

import { ErrorState } from "@/components/ui";
import { useStocks } from "@/hooks/useStocks";
import { formatDate } from "@/lib/format";
import { TICKERS } from "@/lib/tickers";
import { StockGrid, StockGridSkeleton } from "./StockGrid";

export function HomeStocks() {
  const { data, error, isLoading, reload } = useStocks();

  if (error) {
    return <ErrorState title="Couldn't load stocks" message={error} onRetry={reload} />;
  }
  if (isLoading || !data) {
    return <StockGridSkeleton count={TICKERS.length} />;
  }

  // Newest price date across all stocks
  const asOf = data
    .map((s) => s.asOf)
    .filter((d): d is string => d !== null)
    .sort()
    .at(-1);

  return (
    <div className="space-y-4">
      {asOf && <p className="text-sm text-muted">Closing prices as of {formatDate(asOf)}</p>}
      <StockGrid stocks={data} />
    </div>
  );
}