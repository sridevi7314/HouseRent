const jwt = require("jsonwebtoken");
const User = require("../models/User");

const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

const verifyAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin only" });
  }
  next();
};

const verifyOwner = (req, res, next) => {
  if (!["admin", "owner"].includes(req.user?.role)) {
    return res.status(403).json({ message: "Access denied. Owner only" });
  }
  next();
};

const verifyTenant = (req, res, next) => {
  if (!["admin", "tenant"].includes(req.user?.role)) {
    return res.status(403).json({ message: "Access denied. Tenant only" });
  }
  next();
};

module.exports = {
  verifyToken,
  verifyAdmin,
  verifyOwner,
  verifyTenant,
};
