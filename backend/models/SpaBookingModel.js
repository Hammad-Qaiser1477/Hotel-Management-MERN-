import mongoose from "mongoose";
const SpaBookingSchema = new mongoose.Schema({


    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

    service: { type: mongoose.Schema.Types.ObjectId, ref: 'SpaService' },

    date: Date,

    time: String,

    status: { type: String, default: 'Pending' }
},

    { timestamps: true });
const SpaBooking = mongoose.model("SpaBooking", SpaBookingSchema)
export default SpaBooking

