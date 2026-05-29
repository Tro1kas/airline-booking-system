import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";

import Booking from "@/models/Booking";

export async function GET(
  request: Request,
  context: any
) {
  try {
    await connectDB();

    const reference =
      context.params.reference;

    const booking = await Booking.findOne({
      bookingReference: reference,
    }).populate("flightId");

    if (!booking) {
      return NextResponse.json({
        success: false,
        error: "Booking not found",
      });
    }

    return NextResponse.json({
      success: true,
      booking,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json({
      success: false,
      error: "Failed to fetch booking",
    });
  }
}