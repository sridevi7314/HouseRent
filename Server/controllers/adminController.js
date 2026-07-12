const User = require("../models/User");
const Property = require("../models/Property");
const Booking = require("../models/Booking");

const getAdminOverview = async (req, res) => {
  try {
    const [users, properties, bookings] = await Promise.all([
      User.countDocuments(),
      Property.countDocuments(),
      Booking.countDocuments(),
    ]);

    const owners = await User.countDocuments({ role: "owner" });
    const tenants = await User.countDocuments({ role: "tenant" });

    return res.status(200).json({
      users,
      owners,
      tenants,
      properties,
      bookings,
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to load admin overview" });
  }
};

const getAdminUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ message: "Failed to load users" });
  }
};

const approveOwner = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.role = "owner";
    await user.save();

    return res.status(200).json({ message: "Owner approved successfully", user });
  } catch (error) {
    return res.status(500).json({ message: "Failed to approve owner" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await User.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete user" });
  }
};

const getAdminProperties = async (req, res) => {
  try {
    const properties = await Property.find().populate("owner", "name email").sort({ createdAt: -1 });
    return res.status(200).json(properties);
  } catch (error) {
    return res.status(500).json({ message: "Failed to load properties" });
  }
};

const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    await Property.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: "Property deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete property" });
  }
};

const getAdminBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("property", "title location")
      .populate("tenant", "name email")
      .populate("owner", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(bookings);
  } catch (error) {
    return res.status(500).json({ message: "Failed to load bookings" });
  }
};

module.exports = {
  getAdminOverview,
  getAdminUsers,
  approveOwner,
  deleteUser,
  getAdminProperties,
  deleteProperty,
  getAdminBookings,
};
