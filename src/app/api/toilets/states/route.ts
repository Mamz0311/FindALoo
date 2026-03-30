import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const states = await db.toilet.findMany({
      select: { state: true },
      distinct: ["state"],
      orderBy: { state: "asc" },
    });

    // Also get count per state
    const stateCounts = await db.toilet.groupBy({
      by: ["state"],
      _count: { id: true },
    });

    const result = states.map((s) => {
      const count = stateCounts.find((sc) => sc.state === s.state)?._count.id || 0;
      return { state: s.state, count };
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error fetching states:", error);
    return NextResponse.json(
      { error: "Failed to fetch states" },
      { status: 500 }
    );
  }
}
