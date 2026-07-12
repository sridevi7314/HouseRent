const express = require("express");
const {
  createProperty,
  getProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
} = require("../controllers/propertyController");
const { verifyToken, verifyOwner } = require("../middlewares/auth");

const router = express.Router();

router.get("/", getProperties);
router.get("/:id", getPropertyById);

router.post("/", verifyToken, verifyOwner, createProperty);
router.put("/:id", verifyToken, verifyOwner, updateProperty);
router.delete("/:id", verifyToken, verifyOwner, deleteProperty);

module.exports = router;
