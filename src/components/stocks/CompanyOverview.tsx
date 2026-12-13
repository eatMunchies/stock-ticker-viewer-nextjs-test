import { Card, Stat } from "@/components/ui";
import { cn } from "@/lib/cn";
import { NA, formatMarketCap, orNA } from "@/lib/format";
import type { CompanyInfo } from "@/types/stock";

export function CompanyOverview({ company }: { company: CompanyInfo }) {
  const description = orNA(company.description);

  return (
    <Card className="flex h-full flex-col gap-5">
      <h2 className="text-lg font-semibold">Company overview</h2>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-5">
        <Stat label="Symbol" value={company.symbol} mono />
        <Stat label="Asset type" value={orNA(company.assetType)} />
        <Stat label="Name" value={orNA(company.name)} className="col-span-2" />
        <Stat label="Exchange" value={orNA(company.exchange)} />
        <Stat label="Market cap" value={formatMarketCap(company.marketCap)} mono />
        <Stat label="Sector" value={orNA(company.sector)} />
        <Stat label="Industry" value={orNA(company.industry)} />
        <div className="col-span-2">
          <dt className="text-xs font-medium uppercase tracking-wide text-muted">Description</dt>
          <dd className={cn("mt-1 text-sm leading-relaxed", description === NA && "text-muted")}>
            {description}
          </dd>
        </div>
      </dl>

      {company.source === "listing" && (
        <p className="mt-auto border-t border-border pt-4 text-xs leading-relaxed text-muted">
          Sector, industry, market cap and description come from AlphaVantage&apos;s Company
          Overview endpoint, which requires a premium API key.
        </p>
      )}
    </Card>
  );
}