import mongoose from "mongoose";
const ReviewSchema = new mongoose.Schema({

    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

    room: { type: mongoose.Schema.Types.ObjectId, ref: 'Room' },

    rating: { type: Number, min: 1, max: 5 },
    comment: String,

    isVisible: { type: Boolean, default: true }
},

    { timestamps: true });
const Review = mongoose.model("Review", ReviewSchema)
export default Review

