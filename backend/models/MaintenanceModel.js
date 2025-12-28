import mongoose from "mongoose";
const MaintenanceSchema = new mongoose.Schema({

    room: { type: mongoose.Schema.Types.ObjectId, ref: 'Room' },

    taskName: { type: String, required: true },

    priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },

    status: { type: String, enum: ['Pending', 'In Progress', 'Completed'], default: 'Pending' },

    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Staff
},

    { timestamps: true });
const Maintenance = mongoose.model("Maintenance", MaintenanceSchema)
export default Maintenance

