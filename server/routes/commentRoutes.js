const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  addComment,
  getComments
} = require("../controllers/commentController");

router.post("/:id", auth, addComment);

router.get("/:id", getComments);

module.exports = router;