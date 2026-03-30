import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const state = searchParams.get("state")?.trim() || "";

    const where: Record<string, unknown> = {};
    if (state) where.state = state;

    // Get all toilets matching the state filter
    const allToilets = await db.toilet.findMany({
      where,
      select: { city: true, state: true },
      orderBy: { city: "asc" },
    });

    // Deduplicate by city and count
    const cityMap = new Map<string, { city: string; state: string; count: number }>();
    for (const t of allToilets) {
      if (!cityMap.has(t.city)) {
        cityMap.set(t.city, { city: t.city, state: t.state, count: 0 });
      }
      cityMap.get(t.city)!.count++;
    }

    return NextResponse.json(Array.from(cityMap.values()));
  } catch (error) {
    console.error("Error fetching cities:", error);
    return NextResponse.json(
      { error: "Failed to fetch cities" },
      { status: 500 }
    );
  }
}
