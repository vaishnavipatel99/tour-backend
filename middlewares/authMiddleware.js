import jwt from 'jsonwebtoken';

export const verifyAdmin = async (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1]; // Extract Bearer token from Authorization header
    if (!token) return res.status(403).send("Access denied.");

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET_KEY); // Use your actual secret key
        req.admin = verified; // Attach the verified admin info to the request
        next(); // Proceed to the next middleware or route handler
    } catch (err) {
        res.status(400).send("Invalid token.");
    }
};
