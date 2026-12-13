import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type CardProps = ComponentProps<"div"> & {
  interactive?: boolean;
};

export function Card({ className, interactive = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card border border-border bg-surface p-5 shadow-card",
        interactive &&
          "transition duration-200 hover:-translate-y-0.5 hover:border-accent focus-within:ring-2 focus-within:ring-accent",
        className,
      )}
      {...props}
    />
  );
}