import Reservation from "../models/ReservationModel.js"

const createReservation = async (req, res) => {
    try {
        const { user, resturant, date, time, guests, status } = req.body

        if (!user || !resturant || !date || !time) {
            return res.status(400).json({ success: false, message: "Missing required fields" })
        }

        const existingReservation = await Reservation.findOne({ 
            user, 
            resturant, 
            date, 
            time, 
            status: { $ne: 'Cancelled' } 
        })

        if (existingReservation) {
            return res.status(409).json({ success: false, message: "You already have a reservation for this time" })
        }

        const reservation = await Reservation.create({ user, resturant, date, time, guests, status })

        return res.status(201).json({ success: true, message: "Table Reserved Successfully", reservation })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}
const fetchReservations = async (req, res) => {
    try {
        console.log("Fetching Reservations...");

        // Pehle check karte hain ki data hai bhi ya nahi
        const count = await Reservation.countDocuments();
        console.log(`Total Documents found in DB: ${count}`);

        if (count === 0) {
             return res.status(200).json({ success: true, reservations: [] });
        }

        const reservations = await Reservation.find()
            .populate("user", "-password")
            .populate("resturant");
        
        console.log("Reservations Fetched Successfully");
        return res.status(200).json({ success: true, reservations });
    }
    catch (err) {
        
        console.error("🔥 ERROR DETECTED:", err.message);
        console.error("Full Error:", err);

        // Frontend ko 200 OK bhejo empty data ke saath
        return res.status(200).json({ 
            success: true, 
            reservations: [], 
            message: "Data fetch failed, returning empty list to prevent crash." 
        });
    }
}

const fetchReservationById = async (req, res) => {
    try {
        const reservationId = req.params.id

        const reservation = await Reservation.findById(reservationId)
            .populate("user", "-password")
            .populate("resturant")

        if (!reservation) {
            return res.status(404).json({ success: false, message: "Reservation not found" })
        }

        return res.status(200).json({ success: true, reservation })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const updateReservation = async (req, res) => {
    try {
        const reservationId = req.params.id
        
        const updatedReservation = await Reservation.findByIdAndUpdate(
            reservationId,
            { $set: req.body },
            { new: true }
        ).populate("user", "-password").populate("resturant")

        if (!updatedReservation) {
            return res.status(404).json({ success: false, message: "Reservation not found" })
        }

        return res.status(200).json({ success: true, message: "Reservation Updated Successfully", reservation: updatedReservation })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const deleteReservation = async (req, res) => {
    try {
        const reservationId = req.params.id
        
        const deletedReservation = await Reservation.findByIdAndDelete(reservationId)

        if (!deletedReservation) {
            return res.status(404).json({ success: false, message: "Reservation not found" })
        }

        return res.status(200).json({ success: true, message: "Reservation Cancelled/Deleted Successfully" })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

export {
    createReservation, fetchReservations, fetchReservationById, updateReservation, deleteReservation
}