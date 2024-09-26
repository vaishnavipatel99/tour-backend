// import mongoose from 'mongoose';

// const AdminSchema = new mongoose.Schema({
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
// });

// export default mongoose.model('Admin', AdminSchema);


import mongoose from 'mongoose';

const AdminSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    default: "admin"  // Default to admin role
  }
});

const Admin = mongoose.model('Admin', AdminSchema);
export default Admin;
