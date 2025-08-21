import jwt from 'jsonwebtoken';

const authication = (req, res, next) => {
    const authHeader = req.headers['authorization']; // Fix: Correct header case
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: "Token is not provided" });
    } else {
        jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
            if (err) {
                return res.status(403).json({ message: "Token is invalid" });
            } else {
                req.user = user;
                next();
            }
        });
    }
};

export default authication;
