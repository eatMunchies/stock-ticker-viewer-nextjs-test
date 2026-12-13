import { Badge } from "./Badge";
import { TrendArrow } from "./TrendArrow";
import { cn } from "@/lib/cn";
import { formatPctAbs } from "@/lib/format";
import { TREND_TONE, trendOf } from "@/lib/trend";

type ChangePillProps = {
  value: number | null;
  showArrow?: boolean;
  className?: string;
};

export function ChangePill({ value, showArrow = true, className }: ChangePillProps) {
  const trend = trendOf(value);

  if (value == null || trend == null) {
    return <Badge className={cn("font-mono leading-4", className)}>—</Badge>;
  }

  return (
    <Badge tone={TREND_TONE[trend]} className={cn("font-mono leading-4 tabular-nums", className)}>
      {showArrow && <TrendArrow trend={trend} inheritColor />}
      <span className="sr-only">{trend}</span>
      {formatPctAbs(value)}
    </Badge>
  );
}