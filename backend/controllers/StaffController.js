import Staff from "../models/StaffModel.js";
import User from "../models/User.js"; 
import bcrypt from "bcryptjs";

// --- 1. Create Staff ---
const createStaff = async (req, res) => {
    try {
        let { name, email, phone, role, salary, shift, address, joiningDate, imageUrl, status, password } = req.body;

        const existingStaff = await Staff.findOne({ email });
        if (existingStaff) {
            return res.status(409).json({ success: false, message: `Staff with email ${email} already exists` });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ success: false, message: `Login account for ${email} already exists` });
        }

        const staff = await Staff.create({ 
            name, email, phone, role, salary, shift, address, joiningDate, imageUrl, status 
        });

        const plainPassword = password || "123456";
        const hashedPassword = await bcrypt.hash(plainPassword, 10);

        await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });

        return res.status(201).json({ success: true, message: "Staff & User Created", staff });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ success: false, message: "Error creating staff", error: err.message });
    }
};

// --- 2. Fetch All ---
const fetchStaffs = async (req, res) => {
    try {
        const staff = await Staff.find();
        return res.status(200).json({ success: true, staff });
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Error fetching staff", error: err });
    }
};

// --- 3. Fetch By ID ---
const fetchStaffsById = async (req, res) => {
    try {
        const staff = await Staff.findById(req.params.id);
        return res.status(200).json({ success: true, staff });
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Error fetching staff", error: err });
    }
};

// --- 4. Update Staff (And Sync User) ---
const updateStaff = async (req, res) => {
    try {
        const staffId = req.params.id;
        
        // Destructure karke fields nikalo (Security ke liye)
        // Password update hum alag route se karte hain usually, yahan sirf details
        const { name, email, phone, role, salary, shift, address, joiningDate, imageUrl, status } = req.body;

        // 1. Purana Staff dhundo (Taake purana email mil sake User update ke liye)
        const oldStaff = await Staff.findById(staffId);
        if (!oldStaff) {
            return res.status(404).json({ success: false, message: "Staff not found" });
        }

        // 2. Staff Table Update karo
        const updatedStaff = await Staff.findByIdAndUpdate(
            staffId, 
            { name, email, phone, role, salary, shift, address, joiningDate, imageUrl, status },
            { new: true, runValidators: true }
        );

        // 3. User Table (Login) bhi Update karo (Agar Email/Name/Role badla hai)
        // Hum purane email se User dhoond kar naye details set karenge
        if (oldStaff.email) {
            await User.findOneAndUpdate(
                { email: oldStaff.email }, 
                { 
                    name: name,
                    email: email, // Email bhi update ho jayega
                    role: role 
                }
            );
        }

        return res.status(200).json({ success: true, updated_staff: updatedStaff });
    }
    catch (err) {
        console.error("🔥 Update Error:", err); // <-- Terminal mein Error yahan dikhega
        
        // Agar Duplicate Email ka error hai
        if (err.code === 11000) {
            return res.status(409).json({ success: false, message: "Email already exists in system" });
        }

        return res.status(500).json({ success: false, message: "Error updating staff: " + err.message });
    }
};

// --- 5. Delete ---
const deleteStaff = async (req, res) => {
    try {
        const staff = await Staff.findById(req.params.id);
        if (!staff) return res.status(404).json({ success: false, message: "Staff not found" });

        await Staff.findByIdAndDelete(req.params.id);
        await User.findOneAndDelete({ email: staff.email });

        return res.status(200).json({ success: true, message: "Staff & User Deleted" });
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Error deleting staff", error: err });
    }
};

// --- IMPORTANT: EXPORT ---
export {
    createStaff, 
    fetchStaffs, 
    fetchStaffsById, 
    updateStaff, 
    deleteStaff
};