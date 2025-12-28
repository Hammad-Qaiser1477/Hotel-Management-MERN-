import * as ResturantController from '../controllers/ResturantController.js'
import express from "express"

const ResturantRouter =  express.Router()

ResturantRouter.post("/", ResturantController.createResturant )
ResturantRouter.get("/", ResturantController.fetchResturants )
ResturantRouter.get("/:id", ResturantController.fetchResturantById)
ResturantRouter.put("/:id", ResturantController.updateResturant)
ResturantRouter.delete("/:id",ResturantController.deleteResturant)


export default ResturantRouter
