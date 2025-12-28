import mongoose from "mongoose";
const FacilitiesSchema = new mongoose.Schema({

    name: { type: String, required: true },
    
    description: String,
    
    image: String,
    
    isActive: { type: Boolean, default: true }
}, 
{ timestamps: true }


);
const Facilities = mongoose.model("Facilities", FacilitiesSchema)
export default Facilities

// (General facilities like Gym, Pool access)