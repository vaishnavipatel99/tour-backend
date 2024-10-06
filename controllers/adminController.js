import Admin from '../models/Admin.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Tour from '../models/Tour.js';


export const adminLogin = async (req, res) => {
  const { email, password } = req.body;
  console.log(req.body)
  try {
    const admin = await Admin.findOne({ email });
    console.log(admin)
    if (!admin) return res.status(404).json({ success: false, message: 'Admin not found' });

    const isMatch = await bcrypt.compare(password, admin.password);
    console.log(isMatch)
    if (!isMatch) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    // const token = response.data.token; // Assume the token is returned in the response
    // localStorage.setItem('auth_token', token); 
    // console.log(token);
    
    const token = jwt.sign({ id: admin._id , role: admin.role }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' });
    res.status(200).json({ success: true, token });
  } catch (error) {
    console.log('error',error)
    res.status(500).json({ success: false, message: 'Server error' });
  }
};


