import Review from "../models/ReviewModel.js"

const createReview = async (req, res) => {
    try {
        const { user, room, rating, comment, isVisible } = req.body

        if (!user || !room || !rating) {
            return res.status(400).json({ success: false, message: "User, Room and Rating are required" })
        }

        const existingReview = await Review.findOne({ user, room })

        if (existingReview) {
            return res.status(409).json({ success: false, message: "You have already reviewed this room" })
        }

        const review = await Review.create({ user, room, rating, comment, isVisible })

        return res.status(201).json({ success: true, message: "Review Submitted Successfully", review })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchReviews = async (req, res) => {
    try {
        const reviews = await Review.find()
            .populate("user", "-password")
            .populate("room")
        
        return res.status(200).json({ success: true, reviews })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchReviewById = async (req, res) => {
    try {
        const reviewId = req.params.id

        const review = await Review.findById(reviewId)
            .populate("user", "-password")
            .populate("room")

        if (!review) {
            return res.status(404).json({ success: false, message: "Review not found" })
        }

        return res.status(200).json({ success: true, review })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const updateReview = async (req, res) => {
    try {
        const reviewId = req.params.id
        
        const updatedReview = await Review.findByIdAndUpdate(
            reviewId,
            { $set: req.body },
            { new: true }
        ).populate("user", "-password").populate("room")

        if (!updatedReview) {
            return res.status(404).json({ success: false, message: "Review not found" })
        }

        return res.status(200).json({ success: true, message: "Review Updated Successfully", review: updatedReview })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const deleteReview = async (req, res) => {
    try {
        const reviewId = req.params.id
        
        const deletedReview = await Review.findByIdAndDelete(reviewId)

        if (!deletedReview) {
            return res.status(404).json({ success: false, message: "Review not found" })
        }

        return res.status(200).json({ success: true, message: "Review Deleted Successfully" })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

export {
    createReview, fetchReviews, fetchReviewById, updateReview, deleteReview
}