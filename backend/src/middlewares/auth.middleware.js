const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const redisClient = require("../db/redis");

const authUser = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        const isTokenBlacklisted = await redisClient.get(`blacklist:${token}`);

        if (isTokenBlacklisted) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decoded);
        req.user = decoded;
        next();
    } catch (error) {
        console.log(error);
        res.status(401).json({ message: error.message });
    }
}

module.exports = {authUser};
