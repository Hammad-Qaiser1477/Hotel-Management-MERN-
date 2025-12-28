import * as MaintenanceController from "../controllers/MaintenanceController.js"
import express from "express"

const MaintenanceRouter =  express.Router()

MaintenanceRouter.post("/", MaintenanceController.createMaintenance )
MaintenanceRouter.get("/", MaintenanceController.fetchMaintenances )
MaintenanceRouter.get("/:id", MaintenanceController.fetchMaintenanceById)
MaintenanceRouter.put("/:id", MaintenanceController.updateMaintenance)
MaintenanceRouter.delete("/:id",MaintenanceController.deleteMaintenance)


export default MaintenanceRouter