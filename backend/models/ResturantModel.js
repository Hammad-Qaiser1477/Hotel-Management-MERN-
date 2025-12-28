import mongoose from "mongoose";
const ResturantSchema = new mongoose.Schema({

    name: { type: String, required: true },

    timings: String,

    menu: [{
        itemName: String,
        price: Number,
        category: String,
        image: String
    }]
},

    { timestamps: true }
);
const Resturant = mongoose.model("Resturant", ResturantSchema)
export default Resturant

