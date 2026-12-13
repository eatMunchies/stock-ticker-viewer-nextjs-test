"use client";

import { ErrorState } from "@/components/ui";
import { useStock } from "@/hooks/useStocks";
import { BackLink } from "./BackLink";
import { CompanyOverview } from "./CompanyOverview";
import { PriceChart } from "./PriceChart";
import { PriceTable } from "./PriceTable";
import { StockDetailSkeleton } from "./StockDetailSkeleton";
import { StockHeader } from "./StockHeader";

export function StockDetailView({ symbol }: { symbol: string }) {
  const { data, error, isLoading, reload } = useStock(symbol);

  if (error) {
    return (
      <div className="space-y-6">
        <BackLink />
        <ErrorState title={`Couldn't load ${symbol}`} message={error} onRetry={reload} />
      </div>
    );
  }
  if (isLoading || !data) return <StockDetailSkeleton />;

  const { company, prices, hasLogo } = data;

  return (
    <div className="space-y-6">
      <BackLink />
      <StockHeader company={company} latest={prices[0]} hasLogo={hasLogo} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <PriceChart prices={prices} />
        </div>
        <CompanyOverview company={company} />
      </div>

      <PriceTable prices={prices} />
    </div>
  );
}
