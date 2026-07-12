const express = require("express");
const {
  getOwnerOverview,
  getOwnerProperties,
  getOwnerBookings,
} = require("../controllers/ownerController");
const { verifyToken, verifyOwner } = require("../middlewares/auth");

const router = express.Router();

router.get("/overview", verifyToken, verifyOwner, getOwnerOverview);
router.get("/properties", verifyToken, verifyOwner, getOwnerProperties);
router.get("/bookings", verifyToken, verifyOwner, getOwnerBookings);

module.exports = router;
