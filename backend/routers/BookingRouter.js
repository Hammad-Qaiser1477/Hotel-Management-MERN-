import * as BookingController from "../controllers/BookingController.js"
import express from "express"

const bookingRouter =  express.Router()

bookingRouter.post("/", BookingController.createBooking )
bookingRouter.get("/", BookingController.fetchBookings )
bookingRouter.get("/:id", BookingController.fetchBookingById)
bookingRouter.put("/:id", BookingController.updateBooking)
bookingRouter.delete("/:id",BookingController.deleteBooking)
bookingRouter.get("/bill/:id", BookingController.getBookingBill);


export default bookingRouter
