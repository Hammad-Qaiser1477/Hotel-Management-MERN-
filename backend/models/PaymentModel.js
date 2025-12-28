import mongoose from "mongoose";

const PaymentSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

    bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },

    amount: { type: Number, required: true },

    type: { type: String, required: true, default: 'Room Charge' },

    method: { type: String, enum: ['Card', 'Cash', 'Online', 'Room Charge'] },

    transactionId: String,

    status: { type: String, enum: ['Success', 'Failed', 'Pending'], default: 'Pending' }
},
    { timestamps: true });

const Payment = mongoose.model("Payment", PaymentSchema)
export default Payment