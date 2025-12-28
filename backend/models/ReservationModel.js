import mongoose from "mongoose";
const ReservationSchema = new mongoose.Schema({

    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    
    resturant: { type: mongoose.Schema.Types.ObjectId, ref: 'Resturant' },
    
    date: Date,
    
    time: String,
    
    guests: Number,
    
    status: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled'], default: 'Pending' }
}, 

{ timestamps: true });
const Reservation = mongoose.model("Reservation", ReservationSchema)
export default Reservation

