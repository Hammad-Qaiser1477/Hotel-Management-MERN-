import EventHall from "../models/EventHallModel.js"

const createHall = async (req, res) => {
    try {
        const { name, capacity, pricePerDay, images } = req.body

        const existingHall = await EventHall.findOne({ name })

        if (existingHall) {
            return res.status(409).json({ success: false, message: "Hall with this name already exists" })
        }

        const hall = await EventHall.create({ name, capacity, pricePerDay, images })

        return res.status(201).json({ success: true, message: "Hall Created Successfully", hall })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchHalls = async (req, res) => {
    try {
        const halls = await EventHall.find()
        return res.status(200).json({ success: true, halls })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchHallById = async (req, res) => {
    try {
        const hallId = req.params.id

        const hall = await EventHall.findById(hallId)

        if (!hall) {
            return res.status(404).json({ success: false, message: "Hall not found" })
        }

        return res.status(200).json({ success: true, hall })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const updateHall = async (req, res) => {
    try {
        const hallId = req.params.id
        
        const updatedHall = await EventHall.findByIdAndUpdate(
            hallId,
            { $set: req.body },
            { new: true }
        )

        if (!updatedHall) {
            return res.status(404).json({ success: false, message: "Hall not found" })
        }

        return res.status(200).json({ success: true, message: "Hall Updated Successfully", hall: updatedHall })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const deleteHall = async (req, res) => {
    try {
        const hallId = req.params.id
        
        const deletedHall = await EventHall.findByIdAndDelete(hallId)

        if (!deletedHall) {
            return res.status(404).json({ success: false, message: "Hall not found" })
        }

        return res.status(200).json({ success: true, message: "Hall Deleted Successfully" })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

export {
    createHall, fetchHalls, fetchHallById, updateHall, deleteHall
}