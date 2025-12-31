const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // Look for the token in the header
    const token = req.header('x-auth-token');

    if (!token) {
        return res.status(401).json({ message: "No token, authorization denied" });
    }

    try {
        // Verify the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // Add the user ID to the request object
        req.user = decoded.id;
        next(); // Move to the next function (the controller)
    } catch (err) {
        res.status(401).json({ message: "Token is not valid" });
    }
};