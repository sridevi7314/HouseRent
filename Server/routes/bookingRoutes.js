const express = require("express");
const {
  createBooking,
  getBookings,
  updateBookingStatus,
} = require("../controllers/bookingController");
const { verifyToken, verifyTenant, verifyOwner } = require("../middlewares/auth");

const router = express.Router();

router.get("/", verifyToken, getBookings);
router.post("/", verifyToken, verifyTenant, createBooking);
router.put("/:id", verifyToken, verifyOwner, updateBookingStatus);

module.exports = router;
