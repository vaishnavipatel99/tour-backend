    // import express from 'express'
    // import dotenv from 'dotenv'
    // import mongoose from 'mongoose'
    // import cors from 'cors'
    // import cookieparser from 'cookie-parser'

    // import utourRoutes from './routes/tours.js';
    // import userRoute from './routes/users.js'
    // import authRoute from './routes/auth.js'
    // import reviewRoute from './routes/reviews.js'
    // import bookingRoute from './routes/bookings.js'
    // import adminRoutes from './routes/adminRoute.js'
    // import tourRoute from './routes/adminRoute.js'
    // // Load environment variables

    // dotenv.config();
    // const app = express();
    // const port=process.env.PORT || 8000;
    // const corsOptions = {
    //     origin:true,
    //     credentials:true
    // }   

    // //database connection
    // mongoose.set('strictQuery',false);
    // const connect = async()=>{
    //     try {
    //         await mongoose.connect(process.env.MONGO_URI);
    //         console.log("MongoDB database connected");
    //     }catch(error){
    //         console.log("MongoDB database connection failed");
    //     }
    // }
    // // const adminRoutes = require('./routes/admin.js');
    // // //middleware           
    // const { MongoClient } = require('mongodb');
    // const uri = "mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>?retryWrites=true&w=majority";
    // const client = new MongoClient(uri, { useNewUrlParser: true, useUnifiedTopology: true });

    // async function run() {
    //     try {
    //         await client.connect(); // Ensure connection
    //         console.log("Connected successfully to MongoDB");
            
    //         // Perform your database operations here
    //     } catch (error) {
    //         console.error(error);
    //     } finally {
    //         await client.close(); // Close the connection when done
    //     }
    // }

    // run().catch(console.error);





    // app.use(express.json())
    // app.use(cors(corsOptions))
    // app.use(cookieparser())
    // app.use('/api/v1/tours', utourRoutes);
    // app.use('/api/v1/auth',authRoute);
    // app.use('/api/v1/tours',tourRoute);
    // app.use('/api/v1/users',userRoute);
    // app.use('/api/v1/review',reviewRoute);
    // app.use('/api/v1/booking',bookingRoute);
    // app.use('/api/v1/admin', adminRoutes);

    // app.use((req, res) => {
    //     res.status(404).send('Not Found');
    // });

    // app.listen(port,()=>{
    //     connect();
    //     console.log('server listening on port',port);
    // })

import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import cookieParser from 'cookie-parser';

// Import routes
import tourRoutes from './routes/tours.js';
import userRoutes from './routes/users.js';
import authRoutes from './routes/auth.js';
import reviewRoutes from './routes/reviews.js';
import bookingRoutes from './routes/bookings.js';
import adminRoutes from './routes/adminRoute.js';

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

// CORS configuration
const corsOptions = {
    origin: true,
    credentials: true,
};

// Database connection
mongoose.set('strictQuery', false);
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("MongoDB database connected");
    } catch (error) {
        console.error("MongoDB database connection failed:", error);
    }
};

// Middleware
app.use(express.json());
app.use(cors(corsOptions));
app.use(cookieParser());

// API routes
app.use('/api/v1/tours', tourRoutes);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/review', reviewRoutes);
app.use('/api/v1/booking', bookingRoutes);
app.use('/api/v1/admin', adminRoutes);

// Catch-all route for undefined endpoints
app.use((req, res) => {
    res.status(404).send('Not Found');
});

// Start server and connect to the database
app.listen(port, () => {
    connectDB();
    console.log(`Server listening on port ${port}`);
});
