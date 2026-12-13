import { StockCard } from "./StockCard";
import { StockCardSkeleton } from "./StockCardSkeleton";
import type { StockSummary } from "@/types/stock";

const GRID = "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3";

export function StockGrid({ stocks }: { stocks: StockSummary[] }) {
  return (
    <ul className={GRID}>
      {stocks.map((stock) => (
        <li key={stock.symbol}>
          <StockCard stock={stock} />
        </li>
      ))}
    </ul>
  );
}

export function StockGridSkeleton({ count }: { count: number }) {
  return (
    <ul className={GRID} aria-busy="true" aria-label="Loading stocks">
      {Array.from({ length: count }, (_, i) => (
        <li key={i}>
          <StockCardSkeleton />
        </li>
      ))}
    </ul>
  );
}