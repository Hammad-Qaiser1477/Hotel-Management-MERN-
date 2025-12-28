import * as FacilitiesController from "../controllers/FacilitiesController.js"
import express from "express"

const FacilityRouter =  express.Router()

FacilityRouter.post("/", FacilitiesController.createFacility )
FacilityRouter.get("/", FacilitiesController.fetchFacilities )
FacilityRouter.get("/:id", FacilitiesController.fetchFacilityById)
FacilityRouter.put("/:id", FacilitiesController.updateFacility)
FacilityRouter.delete("/:id",FacilitiesController.deleteFacility)


export default FacilityRouter