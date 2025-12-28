import SpaService from "../models/SpaServiceModel.js"

const createSpaService = async (req, res) => {
    try {
        const { name, description, duration, price } = req.body

        const existingService = await SpaService.findOne({ name })

        if (existingService) {
            return res.status(409).json({ success: false, message: "Spa Service with this name already exists" })
        }

        const service = await SpaService.create({ name, description, duration, price })

        return res.status(201).json({ success: true, message: "Spa Service Added Successfully", service })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchSpaServices = async (req, res) => {
    try {
        const services = await SpaService.find()
        return res.status(200).json({ success: true, services })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchSpaServiceById = async (req, res) => {
    try {
        const serviceId = req.params.id

        const service = await SpaService.findById(serviceId)

        if (!service) {
            return res.status(404).json({ success: false, message: "Spa Service not found" })
        }

        return res.status(200).json({ success: true, service })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const updateSpaService = async (req, res) => {
    try {
        const serviceId = req.params.id
        
        const updatedService = await SpaService.findByIdAndUpdate(
            serviceId,
            { $set: req.body },
            { new: true }
        )

        if (!updatedService) {
            return res.status(404).json({ success: false, message: "Spa Service not found" })
        }

        return res.status(200).json({ success: true, message: "Spa Service Updated Successfully", service: updatedService })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const deleteSpaService = async (req, res) => {
    try {
        const serviceId = req.params.id
        
        const deletedService = await SpaService.findByIdAndDelete(serviceId)

        if (!deletedService) {
            return res.status(404).json({ success: false, message: "Spa Service not found" })
        }

        return res.status(200).json({ success: true, message: "Spa Service Deleted Successfully" })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

export {
    createSpaService, fetchSpaServices, fetchSpaServiceById, updateSpaService, deleteSpaService
}