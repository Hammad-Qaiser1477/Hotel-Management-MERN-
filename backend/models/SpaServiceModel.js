import mongoose from "mongoose";
const SpaServiceSchema = new mongoose.Schema({

    name: { type: String, required: true },

    description: String,

    duration: Number, // in minutes

    price: Number
},

    { timestamps: true });
const SpaService = mongoose.model("SpaService", SpaServiceSchema)
export default SpaService

