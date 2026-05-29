import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";

import Booking from "@/models/Booking";
import Flight from "@/models/Flight";

import { v4 as uuidv4 } from "uuid";

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();

    const {
      passengerName,
      passengerEmail,
      flightId,
    } = body;

    const flight = await Flight.findById(flightId);

    if (!flight) {
      return NextResponse.json({
        success: false,
        error: "Flight not found",
      });
    }

    // Prevent overbooking
    if (flight.bookedSeats >= flight.capacity) {
      return NextResponse.json({
        success: false,
        error: "Flight full",
      });
    }

    const bookingReference = uuidv4()
      .slice(0, 8)
      .toUpperCase();

    const booking = await Booking.create({
      bookingReference,

      passengerName,
      passengerEmail,

      flightId,
    });

    // Update booked seats
    flight.bookedSeats += 1;

    await flight.save();

    return NextResponse.json({
      success: true,
      booking,
      bookingReference,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json({
      success: false,
      error: "Booking failed",
    });
  }
}