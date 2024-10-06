// import express from 'express';
// import { adminLogin } from '../controllers/adminController.js';
// import { createTour,updateTour,deleteTour, getAllTour } from '../controllers/tourController.js';
// import  {verifyAdmin}  from '../utils/verifyAdmin.js';
// import { deleteUser, getAllUser } from '../controllers/userController.js';
// import verifyToken from '../utils/verifyToken.js';
// const router = express.Router();

// //manage tours..
// router.post('/login', adminLogin);
// router.post('/tour', verifyAdmin, createTour);
// router.put('/tour/:id', verifyAdmin, updateTour);
// router.delete('/tour/:id', verifyAdmin, deleteTour);
// router.get('/tour', getAllTour)


// //manage users..
// router.get("/",verifyToken,getAllUser);
// router.delete("/:id",verifyToken,deleteUser)
// // router.get('/users', verifyAdmin, manageUsers);

// export default router;


import express from 'express';
import { adminLogin } from '../controllers/adminController.js';
import { createTour, updateTour, deleteTour, getAllTour } from '../controllers/tourController.js';
import { verifyAdmin } from '../utils/verifyAdmin.js'; // Correct import
import { deleteUser, getAllUser } from '../controllers/userController.js';
import { getBooking,getAllBooking,deleteBooking } from '../controllers/bookingController.js';
import verifyToken from '../utils/verifyToken.js';
import {addAdmin} from '../controllers/addAdmin.js';

const router = express.Router();

// Manage tours
router.post('/login', adminLogin);
router.post('/tour', verifyAdmin, createTour);
router.put('/tour/:id', verifyAdmin, updateTour);
router.delete('/tour/:id', verifyAdmin, deleteTour);
router.get('/tour', getAllTour);
router.post('/add', addAdmin);

// Manage users
router.get("/", verifyToken, getAllUser);
router.delete("/:id", verifyToken, deleteUser);
router.get('/bookings', verifyAdmin, getAllBooking);
router.delete('/bookings/:id', verifyAdmin, deleteBooking);

// router.get("/user/:userId/bookings", verifyToken, getUserBookings); // Add this route to get bookings for a specific user

export default router;



//photo
// import express from 'express';
// import { adminLogin } from '../controllers/adminController.js';
// import { createTour, updateTour, deleteTour, getAllTour } from '../controllers/tourController.js';
// import { verifyAdmin } from '../utils/verifyAdmin.js';
// import multer from 'multer';

// const router = express.Router();

// // Configure multer for file uploads
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, 'uploads/'); // Specify the directory to save uploaded files
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + '-' + file.originalname); // Unique filename
//   },
// });

// const upload = multer({ storage });

// router.post('/login', adminLogin);
// router.post('/tour', verifyAdmin, upload.single('photo'), createTour); // Updated to handle file upload
// router.put('/tour/:id', verifyAdmin, upload.single('photo'), updateTour); // Updated to handle file upload
// router.delete('/tour/:id', verifyAdmin, deleteTour);
// router.get('/tour', getAllTour);

// export default router;
