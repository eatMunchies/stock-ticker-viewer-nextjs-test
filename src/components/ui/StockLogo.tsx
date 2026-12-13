"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

const SIZES = { sm: 32, md: 44, lg: 72 } as const;
const FALLBACK_TONES = [
  "bg-gain-soft text-gain",
  "bg-loss-soft text-loss",
  "bg-accent-soft text-accent",
];

type StockLogoProps = {
  symbol: string;
  hasLogo: boolean;
  size?: keyof typeof SIZES;
  className?: string;
};

export function StockLogo({ symbol, hasLogo, size = "md", className }: StockLogoProps) {
  const [failed, setFailed] = useState(false);
  const px = SIZES[size];
  const box = cn("flex shrink-0 items-center justify-center overflow-hidden rounded-xl", className);

  if (!hasLogo || failed) {
    // Same symbol → same pastel every time
    const hash = [...symbol].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
    return (
      <div
        aria-hidden="true"
        className={cn(box, FALLBACK_TONES[hash % FALLBACK_TONES.length], "font-display font-semibold")}
        style={{ width: px, height: px, fontSize: px * 0.36 }}
      >
        {symbol.replace(/[^A-Z]/g, "").slice(0, 2)}
      </div>
    );
  }

  return (
    // White tile even in dark mode: many company logos are dark-on-transparent
    <div className={cn(box, "border border-border bg-white p-1.5")} style={{ width: px, height: px }}>
      <Image
        src={`/api/logos/${encodeURIComponent(symbol)}`}
        alt=""
        width={px}
        height={px}
        unoptimized
        className="h-full w-full object-contain"
        onError={() => setFailed(true)}
      />
    </div>
  );
}