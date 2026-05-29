import dayjs from "dayjs";

export function generateFlights() {
  const flights = [];

  const startDate = dayjs();

  for (let i = 0; i < 30; i++) {
    const currentDate = startDate.add(i, "day");

    const day = currentDate.day();

    // Sydney Flight
    if (day === 5) {
      flights.push({
        flightNumber: "DF100",

        origin: "NZNE",
        destination: "YSSY",

        departureTime: currentDate
          .hour(10)
          .minute(0)
          .toDate(),

        arrivalTime: currentDate
          .hour(13)
          .minute(0)
          .toDate(),

        aircraft: "SyberJet SJ30i",

        capacity: 6,

        bookedSeats: 0,

        price: 1200,
      });
    }

    // Rotorua Flights
    if (day >= 1 && day <= 5) {
      flights.push({
        flightNumber: "DF200",

        origin: "NZNE",
        destination: "NZRO",

        departureTime: currentDate
          .hour(7)
          .minute(0)
          .toDate(),

        arrivalTime: currentDate
          .hour(8)
          .minute(0)
          .toDate(),

        aircraft: "Cirrus SF50",

        capacity: 4,

        bookedSeats: 0,

        price: 350,
      });

      flights.push({
        flightNumber: "DF201",

        origin: "NZRO",
        destination: "NZNE",

        departureTime: currentDate
          .hour(9)
          .minute(0)
          .toDate(),

        arrivalTime: currentDate
          .hour(10)
          .minute(0)
          .toDate(),

        aircraft: "Cirrus SF50",

        capacity: 4,

        bookedSeats: 0,

        price: 350,
      });
    }
  }

  return flights;
}