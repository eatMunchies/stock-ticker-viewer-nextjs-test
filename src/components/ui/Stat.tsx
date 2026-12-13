import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { NA } from "@/lib/format";

type StatProps = {
  label: string;
  value: ReactNode;
  mono?: boolean; // use for numbers
  className?: string;
};

export function Stat({ label, value, mono = false, className }: StatProps) {
  const empty = value == null || value === "" || value === NA;
  return (
    <div className={cn("min-w-0", className)}>
      <dt className="text-xs font-medium uppercase tracking-wide text-muted">{label}</dt>
      <dd
        className={cn(
          "mt-1 truncate text-sm font-medium",
          mono && "font-mono tabular-nums",
          empty && "font-normal text-muted",
        )}
      >
        {empty ? NA : value}
      </dd>
    </div>
  );
}
