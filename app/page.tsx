"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const [flights, setFlights] = useState([]);

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [destination, setDestination] =
    useState("");

  async function fetchFlights() {
    let url =
      "http://localhost:3000/api/flights";

    if (destination) {
      url += `?destination=${destination}`;
    }

    const response = await fetch(url);

    const data = await response.json();

    setFlights(data.flights);
  }

  async function bookFlight(flightId: string) {
    if (!name || !email) {
      alert("Please enter passenger details");

      return;
    }

    const response = await fetch(
      "http://localhost:3000/api/bookings",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          passengerName: name,
          passengerEmail: email,
          flightId,
        }),
      }
    );

    const data = await response.json();

    if (data.success) {
      setName("");
      setEmail("");

      fetchFlights();

      router.push(
        `/booking/${data.bookingReference}`
      );
    } else {
      alert(data.error);
    }
  }

  useEffect(() => {
    fetchFlights();
  }, [destination]);

  return (
    <main className="min-h-screen bg-gray-100">
      <div className="bg-black text-white p-8 shadow-lg">
        <h1 className="text-5xl font-bold">
          Dream Flights
        </h1>

        <p className="mt-2 text-gray-300">
          Premium Airline Booking System
        </p>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Passenger Details
          </h2>

          <div className="flex flex-wrap gap-4">
            <input
              type="text"
              placeholder="Passenger Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="border p-3 rounded w-64"
            />

            <input
              type="email"
              placeholder="Passenger Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="border p-3 rounded w-64"
            />

            <select
              value={destination}
              onChange={(e) =>
                setDestination(
                  e.target.value
                )
              }
              className="border p-3 rounded w-64"
            >
              <option value="">
                All Destinations
              </option>

              <option value="NZRO">
                Rotorua
              </option>

              <option value="YSSY">
                Sydney
              </option>
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {flights.map((flight: any) => (
            <div
              key={flight._id}
              className="bg-white rounded-xl shadow-lg p-6 border"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">
                  {flight.flightNumber}
                </h2>

                <span className="bg-black text-white px-3 py-1 rounded-full text-sm">
                  ${flight.price}
                </span>
              </div>

              <p className="text-xl mt-4">
                {flight.origin} →{" "}
                {flight.destination}
              </p>

              <div className="mt-4 space-y-2 text-gray-700">
                <p>
                  Aircraft:{" "}
                  {flight.aircraft}
                </p>

                <p>
                  Capacity:{" "}
                  {flight.capacity}
                </p>

                <p>
                  Booked Seats:{" "}
                  {flight.bookedSeats}
                </p>

                <p>
                  Available Seats:{" "}
                  {flight.capacity -
                    flight.bookedSeats}
                </p>

                <p>
                  Departure:
                  {" "}
                  {new Date(
                    flight.departureTime
                  ).toLocaleString()}
                </p>

                <p>
                  Arrival:
                  {" "}
                  {new Date(
                    flight.arrivalTime
                  ).toLocaleString()}
                </p>
              </div>

              <button
                onClick={() =>
                  bookFlight(flight._id)
                }
                disabled={
                  flight.bookedSeats >=
                  flight.capacity
                }
                className={`mt-6 w-full py-3 rounded-lg text-white font-semibold ${
                  flight.bookedSeats >=
                  flight.capacity
                    ? "bg-gray-400"
                    : "bg-black hover:bg-gray-800"
                }`}
              >
                {flight.bookedSeats >=
                flight.capacity
                  ? "Flight Full"
                  : "Book Flight"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}