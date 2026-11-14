  const jwt = require("jsonwebtoken");
  const { User } = require("../models/user.model");

  const verifyJWT = async (req, res, next) => {
    try {
      const token =
        req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "");

      if (!token) {
        return res.status(401).json({ success: false, message: "Unauthorized Access" });
      }

      const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

      const user = await User.findById(decodedToken?._id).select("-password -refreshToken");

      if (!user) {
        return res.status(401).json({ success: false, message: "Invalid access token" });
      }

      req.user = user;
      next();
    } catch (error) {
      return res.status(401).json({ success: false, message: error?.message || "Invalid access token" });
    }
  };
  // Admin Authorization Middleware
  const verifyAdmin = (req, res, next) => {
    try {
      if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({
          success: false,
          message: "Access denied. Admin only."
        });
      }

      next();

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };

  module.exports = {
    verifyJWT,
    verifyAdmin
  };

  