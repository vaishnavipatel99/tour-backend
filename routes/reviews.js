import express from "express";
import { createReview, fetchReviews } from "../controllers/reviewController.js";
import { verifyUser } from "../utils/verifyToken.js";

const router = express.Router();

router.post('/:tourId', verifyUser, createReview);
router.get('/', verifyUser, fetchReviews); // New GET route to fetch all reviews

export default router;
