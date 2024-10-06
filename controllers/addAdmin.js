import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import Admin from '../models/UserAdmin.js'; // Adjust path as necessary

export const addAdmin = async () => {
    const email = 'admin@example.com';
    const password = 'admin123'; // Temporary plain text password

    const hashedPassword = await bcrypt.hash(password, 10); // Hashing the password

    const newAdmin = new Admin({
        email,
        password: hashedPassword,
    });

    try {       
        await newAdmin.save();
        console.log('Admin added successfully');    
    } catch (error) {
        console.error('Error adding admin:', error);
    } finally {
        mongoose.connection.close();
    }
};

// Connect to the database and run the addAdmin function
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        console.log('Connected to MongoDB');
        addAdmin();
    })
    .catch(error => {
        console.error('MongoDB connection error:', error);
    });
