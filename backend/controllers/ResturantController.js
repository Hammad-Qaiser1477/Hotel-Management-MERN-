import Resturant from "../models/ResturantModel.js"

const createResturant = async (req, res) => {
    try {
        const { name, timings, menu } = req.body

        const existingResturant = await Resturant.findOne({ name })

        if (existingResturant) {
            return res.status(409).json({ success: false, message: "Restaurant with this name already exists" })
        }

        const resturant = await Resturant.create({ name, timings, menu })

        return res.status(201).json({ success: true, message: "Restaurant Added Successfully", resturant })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchResturants = async (req, res) => {
    try {
        const resturants = await Resturant.find()
        return res.status(200).json({ success: true, resturants })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchResturantById = async (req, res) => {
    try {
        const resturantId = req.params.id

        const resturant = await Resturant.findById(resturantId)

        if (!resturant) {
            return res.status(404).json({ success: false, message: "Restaurant not found" })
        }

        return res.status(200).json({ success: true, resturant })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const updateResturant = async (req, res) => {
    try {
        const resturantId = req.params.id
        
        const updatedResturant = await Resturant.findByIdAndUpdate(
            resturantId,
            { $set: req.body },
            { new: true }
        )

        if (!updatedResturant) {
            return res.status(404).json({ success: false, message: "Restaurant not found" })
        }

        return res.status(200).json({ success: true, message: "Restaurant Updated Successfully", resturant: updatedResturant })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const deleteResturant = async (req, res) => {
    try {
        const resturantId = req.params.id
        
        const deletedResturant = await Resturant.findByIdAndDelete(resturantId)

        if (!deletedResturant) {
            return res.status(404).json({ success: false, message: "Restaurant not found" })
        }

        return res.status(200).json({ success: true, message: "Restaurant Deleted Successfully" })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

export {
    createResturant, fetchResturants, fetchResturantById, updateResturant, deleteResturant
}