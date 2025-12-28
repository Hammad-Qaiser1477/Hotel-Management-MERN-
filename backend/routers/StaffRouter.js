import * as StaffController from '../controllers/StaffController.js'
import express from "express"

const staffRouter =  express.Router()

staffRouter.post("/", StaffController.createStaff )
staffRouter.get("/", StaffController.fetchStaffs )
staffRouter.get("/:id", StaffController.fetchStaffsById)
staffRouter.put("/:id", StaffController.updateStaff)
staffRouter.delete("/:id",StaffController.deleteStaff)


export default staffRouter
