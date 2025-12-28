import mongoose from "mongoose";
const EventHallSchema = new mongoose.Schema({

    name: String,

    capacity: Number,

    pricePerDay: Number,

    images: [String]
},

    { timestamps: true });
const EventHall = mongoose.model("EventHall", EventHallSchema)
export default EventHall

