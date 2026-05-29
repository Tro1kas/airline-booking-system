async function getBooking(reference: string) {
  const response = await fetch(
    `http://localhost:3000/api/bookings/${reference}`,
    {
      cache: "no-store",
    }
  );

  return response.json();
}

export default async function BookingPage({
  params,
}: any) {
  const data = await getBooking(
    params.reference
  );

  if (!data.success) {
    return (
      <main className="p-10">
        <h1 className="text-3xl font-bold">
          Booking Not Found
        </h1>
      </main>
    );
  }

  const booking = data.booking;

  const flight = booking.flightId;

  return (
    <main className="p-10">
      <div className="max-w-2xl mx-auto border rounded-xl p-8 shadow-lg">
        <h1 className="text-4xl font-bold mb-6">
          Booking Confirmation
        </h1>

        <div className="space-y-3">
          <p>
            <strong>
              Booking Reference:
            </strong>{" "}
            {booking.bookingReference}
          </p>

          <p>
            <strong>
              Passenger Name:
            </strong>{" "}
            {booking.passengerName}
          </p>

          <p>
            <strong>
              Passenger Email:
            </strong>{" "}
            {booking.passengerEmail}
          </p>

          <hr className="my-4" />

          <p>
            <strong>
              Flight Number:
            </strong>{" "}
            {flight.flightNumber}
          </p>

          <p>
            <strong>Route:</strong>{" "}
            {flight.origin} →{" "}
            {flight.destination}
          </p>

          <p>
            <strong>
              Aircraft:
            </strong>{" "}
            {flight.aircraft}
          </p>

          <p>
            <strong>
              Departure:
            </strong>{" "}
            {new Date(
              flight.departureTime
            ).toLocaleString()}
          </p>

          <p>
            <strong>
              Arrival:
            </strong>{" "}
            {new Date(
              flight.arrivalTime
            ).toLocaleString()}
          </p>

          <p>
            <strong>Price:</strong> $
            {flight.price}
          </p>
        </div>
      </div>
    </main>
  );
}