import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const state = searchParams.get("state")?.trim() || "";

    const where: Record<string, unknown> = {};
    if (state) where.state = state;

    const areas = await db.toilet.findMany({
      where,
      select: { area: true },
      distinct: ["area"],
      orderBy: { area: "asc" },
    });

    return NextResponse.json(areas.map((a) => a.area));
  } catch (error) {
    console.error("Error fetching areas:", error);
    return NextResponse.json(
      { error: "Failed to fetch areas" },
      { status: 500 }
    );
  }
}
