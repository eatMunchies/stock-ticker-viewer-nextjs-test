import Link from "next/link";
import { Card } from "@/components/ui";

export default function StockNotFound() {
  return (
    <Card className="flex flex-col items-center gap-3 py-12 text-center">
      <p className="font-display text-2xl font-semibold">We couldn&apos;t find that stock</p>
      <p className="max-w-prose text-sm text-muted">
        Bearable only tracks a fixed list of tickers. Head back and pick one from the list.
      </p>
      <Link
        href="/"
        className="mt-2 rounded-full bg-brand px-4 py-2 text-sm font-medium text-brand-foreground hover:opacity-90"
      >
        Back to all stocks
      </Link>
    </Card>
  );
}