import * as RoomController from '../controllers/RoomController.js'
import express from "express"

const roomRouter =  express.Router()

roomRouter.post("/", RoomController.createRoom )
roomRouter.get("/", RoomController.fetchRooms )
roomRouter.get("/:id", RoomController.fetchRoomById)
roomRouter.put("/:id", RoomController.updateRoom)
roomRouter.delete("/:id",RoomController.deleteRoom)


export default roomRouter
