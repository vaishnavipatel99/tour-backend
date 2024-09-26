import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import Admin from './models/Admin.js'; // Adjust the path based on your structure
import dotenv from 'dotenv';
const updateAdminPassword = async () => {
  const email = 'admin@example.com'; // Admin email
  const password = 'admin123'; // Plain text password
  dotenv.config();

  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');
    
    // Find admin by email
    const admin = await Admin.findOne({ email });
    if (!admin) {
      console.log('Admin not found');
      return;
    }

    // Hash the password and update
    const hashedPassword = await bcrypt.hash(password, 10);
    admin.password = hashedPassword;

    await admin.save();
    console.log('Admin password updated successfully');
  } catch (error) {
    console.error('Error updating admin password:', error);
  } finally {
    mongoose.connection.close();
  }
};

// Run the update
updateAdminPassword();
