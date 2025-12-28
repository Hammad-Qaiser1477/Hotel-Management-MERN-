import * as EventBookingController from "../controllers/EventBookingController.js"
import express from "express"

const EventbookingRouter =  express.Router()

EventbookingRouter.post("/", EventBookingController.createEvent )
EventbookingRouter.get("/", EventBookingController.fetchEvents )
EventbookingRouter.get("/:id", EventBookingController.fetchEventsById)
EventbookingRouter.put("/:id", EventBookingController.updateEvent)
EventbookingRouter.delete("/:id",EventBookingController.deleteEvent)


export default EventbookingRouter
