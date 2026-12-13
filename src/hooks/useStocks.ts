import { useFetch } from "./useFetch";
import type { StockDetail, StockSummary } from "@/types/stock";

export function useStocks() {
  return useFetch<StockSummary[]>("/api/stocks");
}

export function useStock(symbol: string) {
  return useFetch<StockDetail>(`/api/stocks/${encodeURIComponent(symbol)}`);
}
