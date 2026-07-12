const express = require("express");
const {
  getAdminOverview,
  getAdminUsers,
  approveOwner,
  deleteUser,
  getAdminProperties,
  deleteProperty,
  getAdminBookings,
} = require("../controllers/adminController");
const { verifyToken, verifyAdmin } = require("../middlewares/auth");

const router = express.Router();

router.get("/overview", verifyToken, verifyAdmin, getAdminOverview);
router.get("/users", verifyToken, verifyAdmin, getAdminUsers);
router.put("/users/:id/approve-owner", verifyToken, verifyAdmin, approveOwner);
router.delete("/users/:id", verifyToken, verifyAdmin, deleteUser);
router.get("/properties", verifyToken, verifyAdmin, getAdminProperties);
router.delete("/properties/:id", verifyToken, verifyAdmin, deleteProperty);
router.get("/bookings", verifyToken, verifyAdmin, getAdminBookings);

module.exports = router;
