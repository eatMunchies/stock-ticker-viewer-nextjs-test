import { getStockDetail } from "@/db/queries";

export async function GET(_req: Request, ctx: RouteContext<"/api/stocks/[symbol]">) {
  const { symbol } = await ctx.params;
  try {
    const detail = await getStockDetail(symbol);
    if (!detail) {
      return Response.json({ error: `Unknown symbol "${symbol}"` }, { status: 404 });
    }
    return Response.json(detail);
  } catch (err) {
    console.error(`[api] /api/stocks/${symbol} failed:`, err);
    return Response.json({ error: "Failed to load stock" }, { status: 500 });
  }
}