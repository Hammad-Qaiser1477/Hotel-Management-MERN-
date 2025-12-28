import mongoose from "mongoose";
const RoomSchema = new mongoose.Schema({

    roomNumber: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['Deluxe', 'Luxury', 'VIP', 'Room'],
        default: 'Room',
        required: true
    },
    pricePerNight: {
        type: String,
        required: true
    },
    pricePerHour: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['available', 'occupied', 'cleaning', 'maintenance'],
        default: 'available'
    },
    images: {
        type: [String],
        required: true
    }
},
{ timestamps: true }
);
const Room = mongoose.model("Room", RoomSchema)
export default Room