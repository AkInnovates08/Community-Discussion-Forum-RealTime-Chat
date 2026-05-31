const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  createDiscussion,
  getDiscussions,
  getDiscussionById
} = require("../controllers/discussionController");

router.post("/", auth, createDiscussion);

router.get("/", getDiscussions);

router.get("/:id", getDiscussionById);

module.exports = router;