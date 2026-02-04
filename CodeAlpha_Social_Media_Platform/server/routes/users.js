const express = require("express");
const auth = require("../middleware/authMiddleware");
const User = require("../models/User");

const router = express.Router();

router.put("/:id/follow", auth, async (req, res) => {
  const user = await User.findById(req.params.id);
  const me = await User.findById(req.userId);

  const isFollowing = me.following.includes(user._id);

  if (!isFollowing) {
    me.following.push(user._id);
    user.followers.push(me._id);
  } else {
    me.following.pull(user._id);
    user.followers.pull(me._id);
  }

  await me.save();
  await user.save();

  res.json({ message: "Updated" });
});

module.exports = router;
