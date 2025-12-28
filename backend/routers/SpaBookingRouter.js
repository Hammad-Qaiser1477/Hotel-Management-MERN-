import * as SpaBookingController from '../controllers/SpaBookingController.js'
import express from "express"

const SpaBookingRouter =  express.Router()

SpaBookingRouter.post("/", SpaBookingController.createSpaBooking )
SpaBookingRouter.get("/", SpaBookingController.fetchSpaBookings )
SpaBookingRouter.get("/:id", SpaBookingController.fetchSpaBookingById)
SpaBookingRouter.put("/:id", SpaBookingController.updateSpaBooking)
SpaBookingRouter.delete("/:id",SpaBookingController.deleteSpaBooking)


export default SpaBookingRouter
