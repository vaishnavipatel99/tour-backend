import express from "express";
import { verifyAdmin } from "../utils/verifyAdmin.js";
import { createBooking, getAllBooking, getBooking } from "../controllers/bookingController.js";

const router = express.Router();

// Removed 'verifyUser' for user-related booking routes
router.post('/', createBooking);  // No token required for creating a booking
router.get('/:id', getBooking);   // No token required for getting a single booking
router.get('/', verifyAdmin, getAllBooking);  // Admin verification still required for fetching all bookings
// router.post('/create-payment-intent', createPaymentIntent);


export default router;
