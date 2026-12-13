"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, ChangePill, TrendArrow } from "@/components/ui";
import { formatDate, formatPctAbs, formatPrice } from "@/lib/format";
import { trendOf } from "@/lib/trend";
import type { PricePoint } from "@/types/stock";

const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const axisDate = (iso: string) => shortDate.format(new Date(`${iso}T00:00:00Z`));
const axisPrice = (n: number) => `$${Math.round(n)}`;

function ChartTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: PricePoint }> }) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="rounded-lg border border-border bg-surface px-3 py-2 text-xs shadow-card">
      <p className="text-muted">{formatDate(p.date)}</p>
      <p className="font-mono text-sm font-semibold tabular-nums">{formatPrice(p.close)}</p>
      <ChangePill value={p.changePct} className="mt-1" />
    </div>
  );
}

/** Closing price over the period. `prices` arrive newest first. */
export function PriceChart({ prices }: { prices: PricePoint[] }) {
  const data = [...prices].reverse(); // charts read left → right, oldest → newest
  const first = data[0];
  const last = data.at(-1);
  const periodPct = first && last ? ((last.close - first.close) / first.close) * 100 : null;
  const periodTrend = trendOf(periodPct);

  return (
    <Card className="flex h-full flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">Closing price</h2>
        {first && periodPct != null && periodTrend && (
          <p className="text-sm text-muted">
            <TrendArrow trend={periodTrend} /> {formatPctAbs(periodPct)} since {formatDate(first.date)}
          </p>
        )}
      </div>

      <div
        className="h-64 sm:h-72"
        role="img"
        aria-label={`Line chart of daily closing prices over ${data.length} trading days. Full values are in the price history table.`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.22} />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey="date"
              tickFormatter={axisDate}
              minTickGap={40}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--muted)", fontSize: 12 }}
            />
            <YAxis
              domain={["auto", "auto"]}
              tickFormatter={axisPrice}
              width={56}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--muted)", fontSize: 12 }}
            />
            <Tooltip
              content={<ChartTooltip />}
              cursor={{ stroke: "var(--muted)", strokeDasharray: "4 4" }}
            />
            <Area
              type="monotone"
              dataKey="close"
              stroke="var(--accent)"
              strokeWidth={2}
              fill="url(#priceFill)"
              dot={false}
              activeDot={{ r: 5, fill: "var(--accent)", stroke: "var(--surface)", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}