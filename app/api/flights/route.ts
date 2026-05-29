import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";

import Flight from "@/models/Flight";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const searchParams = request.nextUrl.searchParams;

    const origin = searchParams.get("origin");

    const destination = searchParams.get("destination");

    let query: any = {};

    if (origin) {
      query.origin = origin;
    }

    if (destination) {
      query.destination = destination;
    }

    const flights = await Flight.find(query).sort({
      departureTime: 1,
    });

    return NextResponse.json({
      success: true,
      flights,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json({
      success: false,
      error: "Failed to fetch flights",
    });
  }
}