import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema({
  bookingReference: String,

  passengerName: String,

  passengerEmail: String,

  flightId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Flight",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Booking =
  mongoose.models.Booking ||
  mongoose.model("Booking", BookingSchema);

export default Booking;