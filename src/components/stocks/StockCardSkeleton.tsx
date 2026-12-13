import { Card, Skeleton } from "@/components/ui";

export function StockCardSkeleton() {
  return (
    <Card className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <Skeleton className="h-11 w-11 rounded-xl" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-3.5 w-32" />
        </div>
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
      <div className="flex items-end justify-between">
        <Skeleton className="h-7 w-24" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
    </Card>
  );
}