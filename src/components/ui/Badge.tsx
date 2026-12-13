import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const TONES = {
  neutral: "bg-surface-muted text-muted",
  gain: "bg-gain-soft text-gain",
  loss: "bg-loss-soft text-loss",
  accent: "bg-accent-soft text-accent",
  brand: "bg-brand text-brand-foreground",
} as const;

export type BadgeTone = keyof typeof TONES; // "neutral" | "gain" | ...

type BadgeProps = ComponentProps<"span"> & { tone?: BadgeTone };

export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        TONES[tone],
        className,
      )}
      {...props}
    />
  );
}