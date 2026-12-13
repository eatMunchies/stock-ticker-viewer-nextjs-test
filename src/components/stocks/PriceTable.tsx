import { Card, ChangePill } from "@/components/ui";
import { formatDate, formatPrice, formatVolume } from "@/lib/format";
import type { PricePoint } from "@/types/stock";

/** Newest first. Scrolls inside the card; header row stays visible. */
export function PriceTable({ prices }: { prices: PricePoint[] }) {
  return (
    <Card padded={false} className="overflow-hidden">
      <div className="flex items-baseline justify-between gap-4 px-4 pt-5 pb-3 sm:px-5">
        <h2 className="text-lg font-semibold">Price history</h2>
        <p className="text-xs text-muted">{prices.length} trading days</p>
      </div>

      <div className="max-h-[28rem] overflow-auto">
        <table className="w-full text-sm">
          <caption className="sr-only">
            Daily closing price, volume and percentage change from the previous day
          </caption>
          <thead className="sticky top-0 z-10 bg-surface text-xs uppercase tracking-wide text-muted">
            <tr className="border-b border-border">
              <th scope="col" className="px-4 py-2 text-left font-medium sm:px-5">Date</th>
              <th scope="col" className="px-2 py-2 text-right font-medium sm:px-3">Close</th>
              <th scope="col" className="px-2 py-2 text-right font-medium sm:px-3">Volume</th>
              <th scope="col" className="px-4 py-2 text-right font-medium sm:px-5">Change</th>
            </tr>
          </thead>
          <tbody>
            {prices.map((p) => (
              <tr key={p.date} className="border-b border-border last:border-0 hover:bg-surface-muted">
                <th scope="row" className="whitespace-nowrap px-4 py-2.5 text-left font-normal sm:px-5">
                  {formatDate(p.date)}
                </th>
                <td className="px-2 py-2.5 text-right font-mono tabular-nums sm:px-3">
                  {formatPrice(p.close)}
                </td>
                <td className="px-2 py-2.5 text-right font-mono tabular-nums text-muted sm:px-3">
                  {formatVolume(p.volume)}
                </td>
                <td className="px-4 py-2.5 text-right sm:px-5">
                  <ChangePill value={p.changePct} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}