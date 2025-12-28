import User from "../models/User.js";

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password"); // Password mat bhejo
        res.status(200).json({ success: true, users });
    } catch (err) {
        res.status(500).json({ success: false, message: "Failed to fetch users" });
    }
};