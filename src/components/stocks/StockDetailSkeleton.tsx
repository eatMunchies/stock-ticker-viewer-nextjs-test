import { Card, Skeleton } from "@/components/ui";
import { BackLink } from "./BackLink";

/** Mirrors StockDetailView's layout so nothing jumps when data arrives */
export function StockDetailSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading stock">
      <BackLink />

      <div className="flex items-center gap-4">
        <Skeleton className="size-[72px] rounded-xl" />
        <div className="space-y-2">
          <Skeleton className="h-9 w-28" />
          <Skeleton className="h-4 w-44" />
          <Skeleton className="h-5 w-32 rounded-full" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="space-y-4 lg:col-span-2">
          <Skeleton className="h-6 w-36" />
          <Skeleton className="h-64 w-full sm:h-72" />
        </Card>
        <Card className="space-y-5">
          <Skeleton className="h-6 w-44" />
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="space-y-1.5">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-4 w-32" />
            </div>
          ))}
        </Card>
      </div>

      <Card className="space-y-3">
        <Skeleton className="h-6 w-32" />
        {Array.from({ length: 8 }, (_, i) => (
          <Skeleton key={i} className="h-8 w-full" />
        ))}
      </Card>
    </div>
  );
}