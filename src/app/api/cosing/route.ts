import { NextResponse } from "next/server";
import {
  getCosIngRegistryStats,
  searchFullCosIngRegistry,
} from "@/lib/data/cosing-registry-server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim();
  const limitParam = Number(searchParams.get("limit") ?? "24");
  const limit = Number.isFinite(limitParam) ? limitParam : 24;

  const { total } = getCosIngRegistryStats();

  if (q.length < 2) {
    return NextResponse.json({
      query: q,
      totalRegistryCount: total,
      results: [],
      source: "European Commission CosIng Inventory v2",
    });
  }

  const results = searchFullCosIngRegistry(q, limit);
  return NextResponse.json({
    query: q,
    totalRegistryCount: total,
    count: results.length,
    results,
    source: "European Commission CosIng Inventory v2",
  });
}
