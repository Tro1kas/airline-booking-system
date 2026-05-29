import mongoose from "mongoose";

const FlightSchema = new mongoose.Schema({
  flightNumber: String,

  origin: String,
  destination: String,

  departureTime: Date,
  arrivalTime: Date,

  aircraft: String,

  capacity: Number,

  bookedSeats: {
    type: Number,
    default: 0,
  },

  price: Number,
});

const Flight =
  mongoose.models.Flight ||
  mongoose.model("Flight", FlightSchema);

export default Flight;