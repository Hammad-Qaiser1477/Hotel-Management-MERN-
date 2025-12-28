import Maintenance from "../models/MaintenanceModel.js"

const createMaintenance = async (req, res) => {
    try {
        const { room, taskName, priority, status, assignedTo } = req.body

        if (!room || !taskName) {
            return res.status(400).json({ success: false, message: "Room and Task Name are required" })
        }

        const existingTask = await Maintenance.findOne({ 
            room, 
            taskName, 
            status: { $ne: 'Completed' } 
        })

        if (existingTask) {
            return res.status(409).json({ success: false, message: "This task is already active for this room" })
        }

        const maintenance = await Maintenance.create({ room, taskName, priority, status, assignedTo })

        return res.status(201).json({ success: true, message: "Maintenance Task Created Successfully", maintenance })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchMaintenances = async (req, res) => {
    try {
        const maintenances = await Maintenance.find()
            .populate("room")
            .populate("assignedTo", "-password")
        
        return res.status(200).json({ success: true, maintenances })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchMaintenanceById = async (req, res) => {
    try {
        const maintenanceId = req.params.id

        const maintenance = await Maintenance.findById(maintenanceId)
            .populate("room")
            .populate("assignedTo", "-password")

        if (!maintenance) {
            return res.status(404).json({ success: false, message: "Maintenance task not found" })
        }

        return res.status(200).json({ success: true, maintenance })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const updateMaintenance = async (req, res) => {
    try {
        const maintenanceId = req.params.id
        
        const updatedMaintenance = await Maintenance.findByIdAndUpdate(
            maintenanceId,
            { $set: req.body },
            { new: true }
        ).populate("room").populate("assignedTo", "-password")

        if (!updatedMaintenance) {
            return res.status(404).json({ success: false, message: "Maintenance task not found" })
        }

        return res.status(200).json({ success: true, message: "Maintenance Status Updated", maintenance: updatedMaintenance })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const deleteMaintenance = async (req, res) => {
    try {
        const maintenanceId = req.params.id
        
        const deletedMaintenance = await Maintenance.findByIdAndDelete(maintenanceId)

        if (!deletedMaintenance) {
            return res.status(404).json({ success: false, message: "Maintenance task not found" })
        }

        return res.status(200).json({ success: true, message: "Maintenance Task Deleted Successfully" })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

export {
    createMaintenance, fetchMaintenances, fetchMaintenanceById, updateMaintenance, deleteMaintenance
}