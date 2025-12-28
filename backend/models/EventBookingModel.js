import mongoose from "mongoose";
const EventBookingSchema = new mongoose.Schema({

    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

    hall: { type: mongoose.Schema.Types.ObjectId, ref: 'EventHall' },

    eventType: String, // Wedding, Meeting etc.

    date: Date,

    status: { type: String, default: 'Pending' }
},

    { timestamps: true });
const EventBooking = mongoose.model("EventBooking", EventBookingSchema)
export default EventBooking

