import Room from "../models/RoomsModel.js"

const createRoom = async (req, res) => {
    try {
        console.log("👉 Room Data Received:", req.body);
        try {
            await Room.collection.dropIndex("email_1");
            console.log("✅ Old Email Index Deleted Successfully");
        } catch (e) {
        }
        let { roomNumber, type, pricePerNight, pricePerHour, status, images } = req.body;
        if (!roomNumber || !pricePerNight || !pricePerHour) {
            return res.status(400).json({ success: false, message: "Missing required fields" });
        }
        const existedRoom = await Room.findOne({ roomNumber });
        if (existedRoom) {
            return res.status(409).json({ success: false, message: `Room ${roomNumber} already exists` });
        }
        const room = await Room.create({ roomNumber, type, pricePerNight, pricePerHour, status, images });
        console.log("🎉 Room Created:", room._id);
        return res.status(201).json({ success: true, room });
    }
    catch (err) {
        console.error("🔥 Room Creation Error:", err);
        return res.status(500).json({ success: false, message: "Server Error: " + err.message, error: err });
    }
}

const fetchRooms = async (req, res) => {
    try {
        const rooms = await Room.find();
        return res.status(200).json({ success: true, rooms })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchRoomById = async (req, res) => {
    try {
        const roomId = req.params.id

        const room = await Room.findById(roomId);

        return res.status(200).json({ success: true, room })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const updateRoom = async (req, res) => {
    try {
        const roomId = req.params.id

        const existedRoom = await Room.findOne({ _id: roomId })

        if (!existedRoom) {
            return res.status(404).json({ success: false, message: `Room does not exists` })
        }


        const { roomNumber, type, pricePerNight, pricePerHour, status, images } = req.body

        await Room.findByIdAndUpdate(roomId, { roomNumber, type, pricePerNight, pricePerHour, status, images });

        const updatedRoom = await Room.findOne({ _id: roomId })


        return res.status(200).json({ success: true, updated_room: updatedRoom })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}
const deleteRoom = async (req, res) => {
    try {
        const roomId = req.params.id

        const existedRoom = await Room.findOne({ _id: roomId })

        if (!existedRoom) {
            return res.status(404).json({ success: false, message: `Room does not exists` })
        }

        await Room.findByIdAndDelete(roomId)

        return res.status(200).json({ success: true, message: "Room deleted successfully" })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}
export {
    createRoom, fetchRooms, fetchRoomById, updateRoom, deleteRoom
}
