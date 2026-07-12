const express = require("express");
const {
  getTenantOverview,
  getTenantBookings,
} = require("../controllers/tenantController");
const { verifyToken, verifyTenant } = require("../middlewares/auth");

const router = express.Router();

router.get("/overview", verifyToken, verifyTenant, getTenantOverview);
router.get("/bookings", verifyToken, verifyTenant, getTenantBookings);

module.exports = router;
