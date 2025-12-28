import Payment from "../models/PaymentModel.js"

const createPayment = async (req, res) => {
    try {
        const { user, bookingId, amount, method, transactionId, status, type } = req.body

        if (!user || !amount) {
            return res.status(400).json({ success: false, message: "User and Amount are required" })
        }

        // Transaction ID check
        if (transactionId) {
            const existingTxn = await Payment.findOne({ transactionId })
            if (existingTxn) {
                return res.status(409).json({ success: false, message: "Transaction ID already exists" })
            }
        }

        // type ko frontend se allow karo
        const payment = await Payment.create({
            user,
            bookingId,
            amount,
            method: method || "Room Charge",
            transactionId,
            status: status || "Pending",
            type: type || "Room Charge" // default fallback
        })

        return res.status(201).json({ success: true, message: "Payment Recorded Successfully", payment })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchPayments = async (req, res) => {
    try {
        const payments = await Payment.find()
            .populate("user", "name email")
            .populate("bookingId")
            .sort({ createdAt: -1 });

        return res.status(200).json({ success: true, payments });
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Error fetching payments", error: err });
    }
}

const fetchPaymentById = async (req, res) => {
    try {
        const paymentId = req.params.id

        const payment = await Payment.findById(paymentId)
            .populate("user", "-password")
            .populate("bookingId")

        if (!payment) {
            return res.status(404).json({ success: false, message: "Payment not found" })
        }

        return res.status(200).json({ success: true, payment })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const updatePayment = async (req, res) => {
    try {
        const paymentId = req.params.id

        const updatedPayment = await Payment.findByIdAndUpdate(
            paymentId,
            { $set: req.body },
            { new: true }
        ).populate("user", "-password").populate("bookingId")

        if (!updatedPayment) {
            return res.status(404).json({ success: false, message: "Payment not found" })
        }

        return res.status(200).json({ success: true, message: "Payment Updated Successfully", payment: updatedPayment })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const deletePayment = async (req, res) => {
    try {
        const paymentId = req.params.id

        const deletedPayment = await Payment.findByIdAndDelete(paymentId)

        if (!deletedPayment) {
            return res.status(404).json({ success: false, message: "Payment not found" })
        }

        return res.status(200).json({ success: true, message: "Payment Deleted Successfully" })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

export {
    createPayment, fetchPayments, fetchPaymentById, updatePayment, deletePayment
}