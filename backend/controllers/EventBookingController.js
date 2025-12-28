import EventBooking from "../models/EventBookingModel.js"

const createEvent = async (req, res) => {
    try {
        const { user, hall, eventType, date, status } = req.body

        if (!hall || !date) {
            return res.status(400).json({ success: false, message: "Hall and Date are required" })
        }

        const existedEventBook = await EventBooking.findOne({ hall, date })

        if (existedEventBook) {
            return res.status(409).json({ success: false, message: "Hall is already booked for this date" })
        }

        const booking = await EventBooking.create({ user, hall, eventType, date, status })

        return res.status(201).json({ success: true, message: "Hall Booked Successfully", booking })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchEvents = async (req, res) => {
    try {
        const events = await EventBooking.find().populate("user").populate("hall")
        return res.status(200).json({ success: true, events })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchEventsById = async (req, res) => {
    try {
        const eventId = req.params.id

        const event = await EventBooking.findById(eventId).populate("user").populate("hall")

        if (!event) {
            return res.status(404).json({ success: false, message: "Event not found" })
        }

        return res.status(200).json({ success: true, event })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const updateEvent = async (req, res) => {
    try {
        const eventId = req.params.id
        const { hall, date } = req.body
        if (hall && date) {
            const existingBooking = await EventBooking.findOne({ hall, date })
            if (existingBooking && existingBooking._id.toString() !== eventId) {
                return res.status(409).json({ success: false, message: "Hall is already booked for this date" })
            }
        }

        const updatedEvent = await EventBooking.findByIdAndUpdate(
            eventId,
            { $set: req.body },
            { new: true }
        ).populate("user").populate("hall")

        if (!updatedEvent) {
            return res.status(404).json({ success: false, message: "Event not found" })
        }

        return res.status(200).json({ success: true, message: "Event Updated Successfully", event: updatedEvent })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const deleteEvent = async (req, res) => {
    try {
        const eventId = req.params.id

        const deletedEvent = await EventBooking.findByIdAndDelete(eventId)

        if (!deletedEvent) {
            return res.status(404).json({ success: false, message: "Event not found" })
        }

        return res.status(200).json({ success: true, message: "Event Deleted Successfully" })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

export {
    createEvent, fetchEvents, fetchEventsById, updateEvent, deleteEvent
}