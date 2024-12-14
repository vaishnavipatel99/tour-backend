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

