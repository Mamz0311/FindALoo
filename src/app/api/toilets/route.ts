import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search")?.trim() || "";
    const state = searchParams.get("state")?.trim() || "";
    const city = searchParams.get("city")?.trim() || "";
    const area = searchParams.get("area")?.trim() || "";
    const type = searchParams.get("type")?.trim() || "";
    const lat = parseFloat(searchParams.get("lat") || "0");
    const lng = parseFloat(searchParams.get("lng") || "0");
    const radius = parseFloat(searchParams.get("radius") || "0"); // km

    const where: Record<string, unknown> = {};

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { area: { contains: search } },
        { city: { contains: search } },
        { state: { contains: search } },
        { address: { contains: search } },
      ];
    }

    if (state) where.state = state;
    if (city) where.city = city;
    if (area) where.area = { contains: area };
    if (type && type !== "all") where.type = type;

    const toilets = await db.toilet.findMany({
      where,
      orderBy: { createdAt: "asc" },
    });

    // If lat/lng provided, calculate distance and sort by nearest
    if (lat && lng && radius > 0) {
      const toiletsWithDistance = toilets.map((t) => {
        const dist = haversineDistance(lat, lng, t.lat, t.lng);
        return { ...t, distance: Math.round(dist * 10) / 10 };
      });
      // Filter by radius and sort by distance
      const filtered = toiletsWithDistance
        .filter((t) => t.distance <= radius)
        .sort((a, b) => a.distance - b.distance);
      return NextResponse.json(filtered);
    }

    return NextResponse.json(toilets);
  } catch (error) {
    console.error("Error fetching toilets:", error);
    return NextResponse.json(
      { error: "Failed to fetch toilets" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, state, city, area, address, type } = body;
    if (!name || !state || !city || !area || !address || !type) {
      return NextResponse.json(
        { error: "Name, state, city, area, address, and type are required" },
        { status: 400 }
      );
    }

    const toilet = await db.toilet.create({
      data: {
        name,
        state,
        city,
        area,
        address,
        type,
        lat: parseFloat(body.lat) || 12.97,
        lng: parseFloat(body.lng) || 77.59,
        openTime: body.openTime || "06:00",
        closeTime: body.closeTime || "22:00",
        isOpen: body.isOpen ?? true,
        rating: parseFloat(body.rating) || 3.0,
        facilities: JSON.stringify(body.facilities || []),
        contact: body.contact || null,
        description: body.description || null,
      },
    });

    return NextResponse.json(toilet, { status: 201 });
  } catch (error) {
    console.error("Error creating toilet:", error);
    return NextResponse.json(
      { error: "Failed to create toilet" },
      { status: 500 }
    );
  }
}

// Haversine formula to calculate distance between two lat/lng points in km
function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180);
}
