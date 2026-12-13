import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type CardProps = ComponentProps<"div"> & {
  interactive?: boolean;
  padded?: boolean;
};

export function Card({ className, interactive = false, padded = true, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card border border-border bg-surface shadow-card",
        padded && "p-5",
        interactive &&
          "transition duration-200 hover:-translate-y-0.5 hover:border-accent focus-within:ring-2 focus-within:ring-accent",
        className,
      )}
      {...props}
    />
  );
}