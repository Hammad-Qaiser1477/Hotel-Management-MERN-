import mongoose from "mongoose";

const staffSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    phone: {
      type: String,
      required: true
    },
    role: {
      type: String,
      required: true,
      // "Maintenance" add kar diya hai
      enum: ["Manager", "Receptionist", "Housekeeping", "Maintenance",]
    },
    salary: {
      type: Number,
      required: true
    },
    shift: {
      type: String,
      enum: ["Morning", "Evening", "Night"],
      default: "Morning"
    },
    address: {
      type: String
    },
    joiningDate: {
      type: Date,
      default: Date.now
    },
    imageUrl: {
      type: String
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Staff", staffSchema);