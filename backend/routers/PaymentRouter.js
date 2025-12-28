import * as PaymentController from '../controllers/PaymentController.js'
import express from "express"

const PaymentRouter =  express.Router()

PaymentRouter.post("/", PaymentController.createPayment )
PaymentRouter.get("/", PaymentController.fetchPayments )
PaymentRouter.get("/:id", PaymentController.fetchPaymentById)
PaymentRouter.put("/:id", PaymentController.updatePayment)
PaymentRouter.delete("/:id",PaymentController.deletePayment)


export default PaymentRouter
