import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import cors from 'cors'
import cookieparser from 'cookie-parser'

import tourRoute from './routes/tours.js';
import userRoute from './routes/users.js'
import authRoute from './routes/auth.js'
import reviewRoute from './routes/reviews.js'
import bookingRoute from './routes/bookings.js'
import adminRoutes from './routes/adminRoute.js'

// Load environment variables
dotenv.config()
const app = express()
const port = process.env.PORT || 8000;
const corsOptions = {
    origin:true,
    credentials:true
}

//datbase connection
mongoose.set('strictQuery',false);
const connect = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log('MongoDB database connected');
        
    }catch(err){
        console.log('MongoDB database connection failed');
        
    }
}
// const adminRoutes = require('./routes/admin.js');
// //middleware
app.use(express.json())
app.use(cors(corsOptions))
app.use(cookieparser())
// app.use('/api/v1/tours', utourRoutes);
app.use('/api/v1/auth',authRoute);
app.use('/api/v1/tours',tourRoute);
app.use('/api/v1/users',userRoute);
app.use('/api/v1/review',reviewRoute);
app.use('/api/v1/booking',bookingRoute);
app.use('/api/v1/admin', adminRoutes);

app.use((req, res) => {
    res.status(404).send('Not Found');
  });

app.listen(port , ()=>{
    connect();
    console.log('server listening on port',port);
    
});


// import express from 'express';
// import dotenv from 'dotenv';
// import mongoose from 'mongoose';
// import cors from 'cors';
// import cookieparser from 'cookie-parser';

// import tourRoute from './routes/tours.js';
// import userRoute from './routes/users.js';
// import authRoute from './routes/auth.js';
// import reviewRoute from './routes/reviews.js';
// import bookingRoute from './routes/bookings.js';
// import adminRoute from './routes/adminRoute.js'; // Import admin routes

// // Load environment variables
// dotenv.config();
// const app = express();
// const port = process.env.PORT || 8000;
// const corsOptions = {
//     origin: true,
//     credentials: true,
// };

// // Database connection
// mongoose.set('strictQuery', false);
// const connect = async () => {
//     try {
//         await mongoose.connect(process.env.MONGO_URI);
//         console.log('MongoDB database connected');
//     } catch (err) {
//         console.log('MongoDB database connection failed');
//     }
// };

// // Middleware
// app.use(express.json());
// app.use(cors(corsOptions));
// app.use(cookieparser());

// // Routes
// app.use('/api/v1/auth', authRoute);
// app.use('/api/v1/tours', tourRoute);
// app.use('/api/v1/users', userRoute);
// app.use('/api/v1/review', reviewRoute);
// app.use('/api/v1/booking', bookingRoute);
// app.use('/api/v1/auth/admin', adminRoute); // Add this line for admin routes

// app.listen(port, () => {
//     connect();
//     console.log('Server listening on port', port);
// });
