
const express = require("express");
const router = express.Router();

const {
  createResource,
  getAllResources,
  getResourceById,
  deleteResource,
} = require("../controllers/resourceController");

const { protect } = require("../middleware/authMiddleware");

// Public routes
router.get("/", getAllResources);
router.get("/:id", getResourceById);

// Protected routes
router.post("/", protect, createResource);
router.delete("/:id", protect, deleteResource);

module.exports = router;
