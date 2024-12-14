// import jwt from 'jsonwebtoken'

// const verifyToken = (req,res,next)=>{
//     const token = req.cookies.accessToken

//     if(!token){
//         return res.status(401).json({success:false,message:"You're not authorize"})
//     }

//     //if token is exist then verify the token

//     jwt.verify(token, process.env.JWT_SECRET_KEY,(err,user)=>{
//         if(err){
//             return res.status(401).json({success:false,message:"token is inavlid"})
//         }

//         req.user = user
//         next() //don't forget to call next
//     })
// }


// export const verifyUser = (req,res,next)=>{
//     verifyToken(req,res,next,()=>{
//         if(req.user.id === req.params.id || req.user.role === 'admin'){
//             next()
//         }else{
//             return res.status(401).json({success:false,message:"You're not authenticated"})
//         }
//     })
// }

// export const verifyAdmin = (req,res,next)=>{
//     verifyToken(req,res,next,()=>{
//         if(req.user.role === 'admin'){
//             next()
//         }else{
//             return res.status(401).json({success:false,message:"You're not authorize"})
//         }
//     })
// }

// import jwt from 'jsonwebtoken';

// // Middleware to verify token
// const verifyToken = (req, res, next) => {
//     const token = req.headers['authorization']?.split(' ')[1]; // Extract Bearer token from Authorization header

//     if (!token) {
//         return res.status(401).json({ success: false, message: "You're not authorized" });
//     }

//     // If token exists, then verify the token
//     jwt.verify(token, process.env.JWT_SECRET_KEY, (err, user) => {
//         if (err) {
//             return res.status(401).json({ success: false, message: "Token is invalid" });
//         }

//         req.user = user; // Attach the decoded user info to the request
//         next(); // Call next to proceed to the next middleware
//     });
// };


// import jwt from 'jsonwebtoken';

// const verifyToken = (req, res, next) => {
//   const token = req.headers.authorization?.split(' ')[1]; // Extract token from the header
//   if (!token) return res.status(401).json({ message: 'No token provided' });

//   jwt.verify(token, process.env.JWT_SECRET_KEY, (err, user) => {
//     if (err) return res.status(403).json({ message: 'Token is not valid' });
//     req.user = user; // Save user info in request
//     next();
//   });
// };

// export default verifyToken;

import jwt from 'jsonwebtoken';

const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]; // Extract token from the header
  if (!token) return res.status(401).json({ message: 'No token provided' });

  jwt.verify(token, process.env.JWT_SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: 'Token is not valid' });
    req.user = user; // Save user info in request
    next();
  });
};

export default verifyToken; // Ensure this is the default export



// Middleware to verify user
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

export const verifyBooking = (req, res, next) => {
    verifyToken(req, res, () => {
        if (req.user) {
            next(); // Proceed if user is authenticated
        } else {
            return res.status(403).json({ success: false, message: "You're not authorized to book" });
        }
    });
};

// export const verifyUser1 = (req, res, next) => {
//   const { role } = req.user;
//   if (role !== 'user') {
//     return res.status(403).json({ message: 'Access denied, not enough permissions.' });
//   }
//   next();
// };

export const verifyAdmin = (req,res,next)=>{
  verifyToken(req,res,next,()=>{
      if(req.user.role === 'admin'){
          next()
      }else{
          return res.status(401).json({success:false,message:"You're not authorize"})
      }
  })
}


// // Middleware to verify admin
// export const verifyAdmin = (req, res, next) => {
//     verifyToken(req, res, () => {
//         // Check if the user is an admin
//         if (req.user.role === 'admin') {
//             next(); // Proceed to the next middleware
//         } else {
//             return res.status(403).json({ success: false, message: "You're not authorized" }); // Change to 403 for forbidden access
//         }
//     });
// };
// export default verifyToken;
