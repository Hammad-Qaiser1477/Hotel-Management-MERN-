import * as SpaServiceController from '../controllers/SpaServiceController.js'
import express from "express"

const SpaServiceRouter =  express.Router()

SpaServiceRouter.post("/", SpaServiceController.createSpaService )
SpaServiceRouter.get("/", SpaServiceController.fetchSpaServices )
SpaServiceRouter.get("/:id", SpaServiceController.fetchSpaServiceById)
SpaServiceRouter.put("/:id", SpaServiceController.updateSpaService)
SpaServiceRouter.delete("/:id",SpaServiceController.deleteSpaService)
export default SpaServiceRouter
