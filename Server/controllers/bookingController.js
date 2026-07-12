const Booking = require("../models/Booking");
const Property = require("../models/Property");

const createBooking = async (req, res) => {
  try {
    const { propertyId, startDate, endDate } = req.body;

    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    const booking = await Booking.create({
      tenant: req.user._id,
      property: property._id,
      owner: property.owner,
      startDate,
      endDate,
      status: "Pending",
    });

    return res.status(201).json(booking);
  } catch (error) {
    return res.status(500).json({ message: "Failed to create booking" });
  }
};

const getBookings = async (req, res) => {
  try {
    const query = req.user.role === "owner"
      ? { owner: req.user._id }
      : { tenant: req.user._id };

    const bookings = await Booking.find(query)
      .populate("property", "title location rent")
      .populate("tenant", "name email")
      .populate("owner", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(bookings);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch bookings" });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Only the owner can update booking status" });
    }

    booking.status = status;
    await booking.save();

    return res.status(200).json(booking);
  } catch (error) {
    return res.status(500).json({ message: "Failed to update booking status" });
  }
};

module.exports = {
  createBooking,
  getBookings,
  updateBookingStatus,
};
