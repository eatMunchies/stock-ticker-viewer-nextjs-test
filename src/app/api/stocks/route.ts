import { connection } from "next/server";
import { getStockList } from "@/db/queries";

export async function GET() {
  await connection();
  try {
    return Response.json(await getStockList());
  } catch (err) {
    console.error("[api] /api/stocks failed:", err);
    return Response.json({ error: "Failed to load stocks" }, { status: 500 });
  }
}