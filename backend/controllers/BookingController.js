import Booking from "../models/BookingModel.js"
import Payment from "../models/PaymentModel.js"; 

const createBooking = async (req, res) => {
    try {
        try {
            await Booking.collection.dropIndexes();
        } catch (e) {}

        let { user, room, checkInDate, checkOutDate, totalAmount, status, paymentStatus } = req.body

        if (!user || !room || !checkInDate || !checkOutDate || !totalAmount) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const requestedCheckIn = new Date(checkInDate);
        const requestedCheckOut = new Date(checkOutDate);

        if (requestedCheckOut <= requestedCheckIn) {
            return res.status(400).json({ success: false, message: "Check-out date must be after Check-in date" });
        }

        const existedBooking = await Booking.findOne({
            room: room,
            status: { $ne: 'Cancelled' },
            $or: [
                {
                    checkInDate: { $lt: requestedCheckOut },
                    checkOutDate: { $gt: requestedCheckIn }
                }
            ]
        });

        if (existedBooking) {
            return res.status(409).json({ success: false, message: "Room is already booked for these dates" });
        }

        const booking = await Booking.create({ 
            user, 
            room, 
            checkInDate: requestedCheckIn, 
            checkOutDate: requestedCheckOut, 
            totalAmount: Number(totalAmount),
            status, 
            paymentStatus 
        });

        return res.status(201).json({ success: true, booking });
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error: " + err.message, error: err })
    }
}

const fetchBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().populate('user').populate('room');
        return res.status(200).json({ success: true, bookings })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchBookingById = async (req, res) => {
    try {
        const bookingId = req.params.id

        const booking = await Booking.findById(bookingId).populate('user').populate('room');

        if (!booking) {
            return res.status(404).json({ success: false, message: "Booking not found" })
        }

        return res.status(200).json({ success: true, booking })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const updateBooking = async (req, res) => {
    try {
        const bookingId = req.params.id
        const updatedBooking = await Booking.findByIdAndUpdate(
            bookingId, 
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!updatedBooking) {
            return res.status(404).json({ success: false, message: "Booking not found" })
        }

        return res.status(200).json({ success: true, updated_booking: updatedBooking })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const deleteBooking = async (req, res) => {
    try {
        const bookingId = req.params.id

        const deletedBooking = await Booking.findByIdAndDelete(bookingId)

        if (!deletedBooking) {
            return res.status(404).json({ success: false, message: "Booking does not exist" })
        }

        return res.status(200).json({ success: true, message: "Booking deleted successfully" })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const getBookingBill = async (req, res) => {
    try {
        const bookingId = req.params.id;

        // 1. Booking Details Lao
        const booking = await Booking.findById(bookingId).populate('user').populate('room');
        if (!booking) {
            return res.status(404).json({ success: false, message: "Booking not found" });
        }
        const extraCharges = await Payment.find({ 
            bookingId: bookingId, 
            status: 'Pending' 
        });

        return res.status(200).json({ success: true, booking, extraCharges });
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Error fetching bill", error: err });
    }
}


export {
    createBooking, getBookingBill, fetchBookings, fetchBookingById, updateBooking, deleteBooking
}