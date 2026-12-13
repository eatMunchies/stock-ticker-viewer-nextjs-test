import { Badge, ChangePill, StockLogo } from "@/components/ui";
import { formatDate, formatPrice, orNA } from "@/lib/format";
import type { CompanyInfo, PricePoint } from "@/types/stock";

type StockHeaderProps = {
  company: CompanyInfo;
  latest: PricePoint | undefined;
  hasLogo: boolean;
};

export function StockHeader({ company, latest, hasLogo }: StockHeaderProps) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex min-w-0 items-center gap-4">
        <StockLogo symbol={company.symbol} hasLogo={hasLogo} size="lg" />
        <div className="min-w-0">
          <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">{company.symbol}</h1>
          <p className="truncate text-muted" title={company.name ?? undefined}>
            {orNA(company.name)}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {company.exchange && <Badge tone="accent">{company.exchange}</Badge>}
            {company.assetType && <Badge>{company.assetType}</Badge>}
          </div>
        </div>
      </div>

      {latest && (
        <div className="sm:text-right">
          <p className="font-mono text-3xl font-semibold tabular-nums">{formatPrice(latest.close)}</p>
          <div className="mt-1 flex items-center gap-2 sm:justify-end">
            <ChangePill value={latest.changePct} />
            <span className="text-xs text-muted">Close · {formatDate(latest.date)}</span>
          </div>
        </div>
      )}
    </div>
  );
}