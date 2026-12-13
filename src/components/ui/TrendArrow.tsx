import { cn } from "@/lib/cn";
import type { Trend } from "@/lib/trend";

const COLORS: Record<Trend, string> = {
  up: "text-gain",
  down: "text-loss",
  flat: "text-muted",
};

type TrendArrowProps = {
  trend: Trend;
  inheritColor?: boolean;
  className?: string;
};

export function TrendArrow({ trend, inheritColor = false, className }: TrendArrowProps) {
  return (
    <svg
      viewBox="0 0 10 10"
      aria-hidden="true"
      className={cn(
        "inline-block size-[0.7em] shrink-0 fill-current align-middle",
        !inheritColor && COLORS[trend],
        className,
      )}
    >
      {trend === "up" && <polygon points="5,1 9.5,9 0.5,9" />}
      {trend === "down" && <polygon points="0.5,1 9.5,1 5,9" />}
      {trend === "flat" && <circle cx="5" cy="5" r="2.5" />}
    </svg>
  );
}