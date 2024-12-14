import express from 'express';
import { adminLogin } from '../controllers/adminController.js';
import { createTour, updateTour, deleteTour, getAllTour } from '../controllers/tourController.js';
import { verifyAdmin } from '../utils/verifyAdmin.js'; // Correct import
import { deleteUser, getAllUser } from '../controllers/userController.js';
import { getAllBooking,deleteBooking } from '../controllers/bookingController.js';
import verifyToken from '../utils/verifyToken.js';
import {fetchReviews} from '../controllers/reviewController.js';

const router = express.Router();

// Manage tours
router.post('/login', adminLogin);
router.post('/tour', verifyAdmin, createTour);
router.put('/tour/:id', verifyAdmin, updateTour);
router.delete('/tour/:id', verifyAdmin, deleteTour);
router.get('/tour', getAllTour);
router.post('/new-tour/',createTour);

// Manage users
router.get("/", verifyToken, getAllUser);
router.delete("/:id", verifyToken, deleteUser);
router.get('/bookings', verifyAdmin, getAllBooking);
router.delete('/bookings/:id', verifyAdmin, deleteBooking);
router.use('/reviews',verifyAdmin, fetchReviews); 

export default router;



