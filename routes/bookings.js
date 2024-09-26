import express from "express";
import {  verifyUser } from "../utils/verifyToken.js";
import { verifyAdmin } from "../utils/verifyAdmin.js";
import { createBooking, getAllBooking, getBooking } from "../controllers/bookingController.js";

const router = express.Router()

router.post('/', verifyUser , createBooking);
router.get('/:id', verifyUser , getBooking);
router.get('/', verifyAdmin , getAllBooking);

export default router