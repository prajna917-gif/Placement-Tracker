const express = require("express");
const authMiddleware = require("../middleware/auth");
const User = require("../models/User");

const router = express.Router();

router.get("/me", authMiddleware, async (req, res) => {
  const user = await User.findByPk(req.userId, {
    attributes: [
      "id", "name", "email", "resumeScore", "resumeFeedback", "resumeFileName",
      "interviewScore", "videoSummary", "readiness",
    ],
  });
  if (!user) return res.status(404).json({ error: "User not found." });
  res.json({ user });
});

module.exports = router;
