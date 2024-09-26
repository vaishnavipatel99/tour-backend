// import jwt from 'jsonwebtoken';

// export const verifyAdmin = (req, res, next) => {
//   const token = req.headers['authorization'];
//   if (!token) return res.status(401).json({ message: 'Access denied' });

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
//     req.admin = decoded;
//     next();
//   } catch (error) {
//     res.status(403).json({ message: 'Invalid token' });
//   }
// };


// import verifyToken from './verifyToken.js'; // Reuse token verification middleware

// export const verifyAdmin = (req, res, next) => {
//   verifyToken(req, res, () => {
//     if (req.user && req.user.role === 'admin') {
//       next(); // If the user has an admin role, proceed
//     } else {
//       return res.status(403).json({ success: false, message: "You're not authorized as admin" });
//     }
//   });
// };

// export default verifyAdmin;


import verifyToken from './verifyToken.js'; // Correctly import verifyToken

export const verifyAdmin = (req, res, next) => {
  verifyToken(req, res, () => { // Call verifyToken
    if (req.user && req.user.role === 'admin') {
      next(); // If the user has an admin role, proceed
    } else {
      return res.status(403).json({ success: false, message: "You're not authorized as admin" });
    }
  });
};
export const verifyUser = (req, res, next) => {
  verifyToken(req, res, () => {
      // Check if the user ID matches or if the user is an admin
      if (req.user.id === req.params.id || req.user.role === 'admin') {
          next(); // Proceed to the next middleware
      } else {
          return res.status(403).json({ success: false, message: "You're not authorized" }); // Change to 403 for forbidden access
      }
  });
};

