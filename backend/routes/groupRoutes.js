
const express = require("express");
const router = express.Router();

const {
  createGroup,
  getAllGroups,
  getGroupById,
  joinGroup,
  leaveGroup,
} = require("../controllers/groupController");

const { protect } = require("../middleware/authMiddleware");

// Group APIs
router.get("/", getAllGroups);
router.get("/:id", getGroupById);

router.post("/", protect, createGroup);
router.post("/:id/join", protect, joinGroup);
router.post("/:id/leave", protect, leaveGroup);

module.exports = router;
