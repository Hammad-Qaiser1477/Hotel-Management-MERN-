import Facilities from "../models/FacilitiesModel.js"

const createFacility = async (req, res) => {
    try {
        const { name, description, image, isActive } = req.body

        const existingFacility = await Facilities.findOne({ name })

        if (existingFacility) {
            return res.status(409).json({ success: false, message: "Facility with this name already exists" })
        }

        const facility = await Facilities.create({ name, description, image, isActive })

        return res.status(201).json({ success: true, message: "Facility Added Successfully", facility })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchFacilities = async (req, res) => {
    try {
        const facilities = await Facilities.find()
        return res.status(200).json({ success: true, facilities })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchFacilityById = async (req, res) => {
    try {
        const facilityId = req.params.id

        const facility = await Facilities.findById(facilityId)

        if (!facility) {
            return res.status(404).json({ success: false, message: "Facility not found" })
        }

        return res.status(200).json({ success: true, facility })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const updateFacility = async (req, res) => {
    try {
        const facilityId = req.params.id
        
        const updatedFacility = await Facilities.findByIdAndUpdate(
            facilityId,
            { $set: req.body },
            { new: true }
        )

        if (!updatedFacility) {
            return res.status(404).json({ success: false, message: "Facility not found" })
        }

        return res.status(200).json({ success: true, message: "Facility Updated Successfully", facility: updatedFacility })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const deleteFacility = async (req, res) => {
    try {
        const facilityId = req.params.id
        
        const deletedFacility = await Facilities.findByIdAndDelete(facilityId)

        if (!deletedFacility) {
            return res.status(404).json({ success: false, message: "Facility not found" })
        }

        return res.status(200).json({ success: true, message: "Facility Deleted Successfully" })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

export {
    createFacility, fetchFacilities, fetchFacilityById, updateFacility, deleteFacility
}