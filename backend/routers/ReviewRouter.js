import * as ReviewController from '../controllers/ReviewController.js'
import express from "express"

const ReviewRouter =  express.Router()

ReviewRouter.post("/", ReviewController.createReview )
ReviewRouter.get("/", ReviewController.fetchReviews )
ReviewRouter.get("/:id", ReviewController.fetchReviewById)
ReviewRouter.put("/:id", ReviewController.updateReview)
ReviewRouter.delete("/:id",ReviewController.deleteReview)


export default ReviewRouter
