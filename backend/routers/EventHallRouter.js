import * as EventHallController from "../controllers/EventHallController.js"
import express from "express"

const EventhallRouter =  express.Router()

EventhallRouter.post("/", EventHallController.createHall )
EventhallRouter.get("/", EventHallController.fetchHalls )
EventhallRouter.get("/:id", EventHallController.fetchHallById)
EventhallRouter.put("/:id", EventHallController.updateHall)
EventhallRouter.delete("/:id",EventHallController.deleteHall)


export default EventhallRouter
