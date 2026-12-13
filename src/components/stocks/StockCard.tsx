import Link from "next/link";
import { Badge, Card, ChangePill, StockLogo } from "@/components/ui";
import { formatPrice } from "@/lib/format";
import type { StockSummary } from "@/types/stock";

export function StockCard({ stock }: { stock: StockSummary }) {
  const { symbol, name, exchange, latestClose, changePct, hasLogo } = stock;

  return (
    <Link
      href={`/stock/${encodeURIComponent(symbol)}`}
      className="block rounded-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Card interactive className="flex h-full flex-col gap-5">
        <div className="flex items-center gap-3">
          <StockLogo symbol={symbol} hasLogo={hasLogo} />
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg font-semibold leading-tight">{symbol}</p>
            <p className="truncate text-sm text-muted" title={name}>{name}</p>
          </div>
          {exchange && <Badge tone="accent">{exchange}</Badge>}
        </div>

        <div className="mt-auto flex items-end justify-between gap-2">
          <p className="font-mono text-xl font-semibold tabular-nums">{formatPrice(latestClose)}</p>
          <ChangePill value={changePct} />
        </div>
      </Card>
    </Link>
  );
}
