import Room from "../models/RoomsModel.js";
import Booking from "../models/BookingModel.js";
import Staff from "../models/StaffModel.js";
import Payment from "../models/PaymentModel.js";

export const getDashboardStats = async (req, res) => {
    try {
        // 1. Basic Counts
        const totalRooms = await Room.countDocuments();
        const activeBookings = await Booking.countDocuments({ status: 'Confirmed' });
        const totalStaff = await Staff.countDocuments();
        
        // 2. Total Revenue (Sirf 'Success' ya 'Paid' payments ka sum)
        const revenueData = await Payment.aggregate([
            { $match: { status: { $in: ['Success', 'Paid'] } } },
            { $group: { _id: null, total: { $sum: "$amount" } } }
        ]);
        const totalRevenue = revenueData.length > 0 ? revenueData[0].total : 0;

        // 3. Chart Data (Last 7 transactions or grouped by date)
        // Hum pichle kuch payments bhejenge graph ke liye
        const graphData = await Payment.aggregate([
            { $match: { status: { $in: ['Success', 'Paid'] } } },
            { 
                $group: { 
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, 
                    amount: { $sum: "$amount" } 
                } 
            },
            { $sort: { _id: 1 } }, // Date wise sort
            { $limit: 7 } // Last 7 days ka data
        ]);

        res.status(200).json({
            success: true,
            stats: {
                totalRooms,
                activeBookings,
                totalStaff,
                totalRevenue
            },
            chartData: graphData
        });

    } catch (err) {
        res.status(500).json({ success: false, message: "Stats Error", error: err });
    }
};