import mongoose from "mongoose";
const BookingSchema = new mongoose.Schema({

    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    room: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true },
    
    checkInDate: { type: Date, required: true },
    
    checkOutDate: { type: Date, required: true },
    
    totalAmount: { type: Number, required: true },
    
    status: {
        type: String,
        enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'],
        default: 'Pending'
    },
    
    paymentStatus: {
        type: String,
        enum: ['Pending', 'Paid', 'Refunded'],
        default: 'Pending'
    }
}, 

{ timestamps: true }
);
const Booking = mongoose.model("Booking", BookingSchema)
export default Booking