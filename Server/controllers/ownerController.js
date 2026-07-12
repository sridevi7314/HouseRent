const Property = require("../models/Property");
const Booking = require("../models/Booking");

const getOwnerOverview = async (req, res) => {
  try {
    const [properties, bookings, pending, approved] = await Promise.all([
      Property.countDocuments({ owner: req.user._id }),
      Booking.countDocuments({ owner: req.user._id }),
      Booking.countDocuments({ owner: req.user._id, status: "Pending" }),
      Booking.countDocuments({ owner: req.user._id, status: "Approved" }),
    ]);

    return res.status(200).json({
      totalProperties: properties,
      totalBookings: bookings,
      pendingRequests: pending,
      approvedBookings: approved,
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to load owner overview" });
  }
};

const getOwnerProperties = async (req, res) => {
  try {
    const properties = await Property.find({ owner: req.user._id }).sort({ createdAt: -1 });
    return res.status(200).json(properties);
  } catch (error) {
    return res.status(500).json({ message: "Failed to load owner properties" });
  }
};

const getOwnerBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ owner: req.user._id })
      .populate("property", "title location")
      .populate("tenant", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(bookings);
  } catch (error) {
    return res.status(500).json({ message: "Failed to load owner bookings" });
  }
};

module.exports = {
  getOwnerOverview,
  getOwnerProperties,
  getOwnerBookings,
};
