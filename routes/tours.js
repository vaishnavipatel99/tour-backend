import express from "express";
import { createTour, deleteTour, getAllTour, getFeaturedTour, getSingleTour, getTourBySearch, getTourCount, updateTour } from "../controllers/tourController.js";

import { verifyAdmin } from "../utils/verifyToken.js";

const router = express.Router()

//create new tour
router.post('/', verifyAdmin, createTour);

//update tour
router.put('/:id', verifyAdmin, updateTour);
router.put('/admin/tour/:id', verifyAdmin, updateTour);

// //delete tour
router.delete('/:id',verifyAdmin, deleteTour);

// //get single new tour
router.get('/:id',getSingleTour);
router.get('/admin/tour/:id',verifyAdmin, getSingleTour);


// //get all tour
router.get('/',getAllTour);

//get tours by search
router.get('/search/getTourBySearch', getTourBySearch);

//get featurde tours
router.get('/search/getFeaturedTours', getFeaturedTour);

router.get('/search/getTourCount', getTourCount);

export default router;