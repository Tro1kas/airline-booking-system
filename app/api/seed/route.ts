import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import Flight from "@/models/Flight";

import { generateFlights } from "@/data/generateFlights";

export async function GET() {
  try {
    await connectDB();

    await Flight.deleteMany({});

    const flights = generateFlights();

    await Flight.insertMany(flights);

    return NextResponse.json({
      success: true,
      message: "Flights seeded successfully",
      total: flights.length,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json({
      success: false,
      error: "Failed to seed flights",
    });
  }
}