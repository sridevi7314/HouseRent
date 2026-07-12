const Booking = require("../models/Booking");
const Property = require("../models/Property");

const getTenantOverview = async (req, res) => {
  try {
    const [bookings, approved, pending] = await Promise.all([
      Booking.countDocuments({ tenant: req.user._id }),
      Booking.countDocuments({ tenant: req.user._id, status: "Approved" }),
      Booking.countDocuments({ tenant: req.user._id, status: "Pending" }),
    ]);

    return res.status(200).json({
      totalBookings: bookings,
      approvedBookings: approved,
      pendingBookings: pending,
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to load tenant overview" });
  }
};

const getTenantBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ tenant: req.user._id })
      .populate("property", "title location rent")
      .sort({ createdAt: -1 });

    return res.status(200).json(bookings);
  } catch (error) {
    return res.status(500).json({ message: "Failed to load tenant bookings" });
  }
};

module.exports = {
  getTenantOverview,
  getTenantBookings,
};
