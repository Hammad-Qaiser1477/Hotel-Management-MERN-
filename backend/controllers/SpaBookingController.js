import SpaBooking from "../models/SpaBookingModel.js"

const createSpaBooking = async (req, res) => {
    try {
        const { user, service, date, time, status } = req.body

        if (!user || !service || !date || !time) {
            return res.status(400).json({ success: false, message: "User, Service, Date and Time are required" })
        }

        const existingBooking = await SpaBooking.findOne({ 
            user, 
            date, 
            time, 
            status: { $ne: 'Cancelled' } 
        })

        if (existingBooking) {
            return res.status(409).json({ success: false, message: "You already have a booking at this time" })
        }

        const booking = await SpaBooking.create({ user, service, date, time, status })

        return res.status(201).json({ success: true, message: "Spa Appointment Booked Successfully", booking })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchSpaBookings = async (req, res) => {
    try {
        const bookings = await SpaBooking.find()
            .populate("user", "-password")
            .populate("service")
        
        return res.status(200).json({ success: true, bookings })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchSpaBookingById = async (req, res) => {
    try {
        const bookingId = req.params.id

        const booking = await SpaBooking.findById(bookingId)
            .populate("user", "-password")
            .populate("service")

        if (!booking) {
            return res.status(404).json({ success: false, message: "Booking not found" })
        }

        return res.status(200).json({ success: true, booking })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const updateSpaBooking = async (req, res) => {
    try {
        const bookingId = req.params.id
        
        const updatedBooking = await SpaBooking.findByIdAndUpdate(
            bookingId,
            { $set: req.body },
            { new: true }
        ).populate("user", "-password").populate("service")

        if (!updatedBooking) {
            return res.status(404).json({ success: false, message: "Booking not found" })
        }

        return res.status(200).json({ success: true, message: "Spa Booking Updated Successfully", booking: updatedBooking })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const deleteSpaBooking = async (req, res) => {
    try {
        const bookingId = req.params.id
        
        const deletedBooking = await SpaBooking.findByIdAndDelete(bookingId)

        if (!deletedBooking) {
            return res.status(404).json({ success: false, message: "Booking not found" })
        }

        return res.status(200).json({ success: true, message: "Spa Booking Cancelled/Deleted Successfully" })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

export {
    createSpaBooking, fetchSpaBookings, fetchSpaBookingById, updateSpaBooking, deleteSpaBooking
}