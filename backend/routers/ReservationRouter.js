import * as ReservationController from '../controllers/ReservationController.js'
import express from "express"

const ReservationRouter =  express.Router()

ReservationRouter.post("/", ReservationController.createReservation )
ReservationRouter.get("/", ReservationController.fetchReservations )
ReservationRouter.get("/:id", ReservationController.fetchReservationById)
ReservationRouter.put("/:id", ReservationController.updateReservation)
ReservationRouter.delete("/:id",ReservationController.deleteReservation)


export default ReservationRouter
