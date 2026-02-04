const express = require("express");
const Post = require("../models/Post");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const content = req.body.content?.trim();

  if (!content || content.length < 3) {
    return res.status(400).json({ error: "Post must be at least 3 characters long" });
  }

  if (content.length > 300) {
    return res.status(400).json({ error: "Post too long" });
  }

  const post = await Post.create({
    user: req.userId,
    content
  });

  res.json(post);
});

router.get("/", auth, async (req, res) => {
  const posts = await Post.find().populate("user", "username");
  res.json(posts);
});

router.put("/:id/like", auth, async (req, res) => {
  const post = await Post.findById(req.params.id);

  const index = post.likes.indexOf(req.userId);

  if (index === -1) {
    post.likes.push(req.userId);
  } else {
    post.likes.splice(index, 1);
  }

  await post.save();
  res.json(post);
});

module.exports = router;
