const express = require("express");
const { getHealthStatus } = require("../controllers/healthController");
const authRoutes = require("./authRoutes");
const propertyRoutes = require("./propertyRoutes");
const bookingRoutes = require("./bookingRoutes");
const adminRoutes = require("./adminRoutes");
const ownerRoutes = require("./ownerRoutes");
const tenantRoutes = require("./tenantRoutes");

const router = express.Router();

router.get("/health", getHealthStatus);
router.use("/auth", authRoutes);
router.use("/properties", propertyRoutes);
router.use("/bookings", bookingRoutes);
router.use("/admin", adminRoutes);
router.use("/owner", ownerRoutes);
router.use("/tenant", tenantRoutes);

module.exports = router;
