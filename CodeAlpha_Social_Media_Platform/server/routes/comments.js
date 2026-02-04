const express = require("express");
const Comment = require("../models/Comment");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

/* Add comment */
router.post("/:postId", auth, async (req, res) => {
  const comment = await Comment.create({
    post: req.params.postId,
    user: req.userId,
    text: req.body.text
  });

  res.json(comment);
});

router.get("/:postId", auth, async (req, res) => {
  const comments = await Comment.find({ post: req.params.postId })
    .populate("user", "username")
    .sort({ createdAt: -1 });

  res.json(comments);
});

module.exports = router;
