import { eq } from "drizzle-orm";
import { db } from "@/db";
import { logos } from "@/db/schema";

export async function GET(_req: Request, ctx: RouteContext<"/api/logos/[symbol]">) {
  const { symbol } = await ctx.params; 
  const logo = await db
    .select()
    .from(logos)
    .where(eq(logos.symbol, symbol.toUpperCase()))
    .get();

  if (logo?.svg) {
    return new Response(logo.svg, {
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "public, max-age=86400, immutable",
        // SVGs can contain scripts; this stops them running if opened directly
        "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
      },
    });
  }
  if (logo?.pngUrl) return Response.redirect(logo.pngUrl, 302);
  return new Response("Not found", { status: 404 });
}