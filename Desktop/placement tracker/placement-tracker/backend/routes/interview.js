const express = require("express");
const authMiddleware = require("../middleware/auth");
const { getQuestions, scoreAnswer } = require("../utils/interviewScorer");
const User = require("../models/User");
const { updateReadiness } = require("../utils/readiness");

const router = express.Router();

router.get("/questions", authMiddleware, (req, res) => {
  res.json({ questions: getQuestions() });
});

// Body: { answers: [{ questionId, answerText }, ...] }
router.post("/submit", authMiddleware, async (req, res) => {
  try {
    const { answers } = req.body;
    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ error: "No answers submitted." });
    }

    const results = answers.map(({ questionId, answerText }) => ({
      questionId,
      ...scoreAnswer(questionId, answerText || ""),
    }));

    const avgScore = Math.round(
      results.reduce((sum, r) => sum + r.score, 0) / results.length
    );

    const summaryText = results
      .map((r) => `${r.questionId}: ${r.score}/100 — ${r.feedback}`)
      .join(" | ");

    const user = await User.findByPk(req.userId);
    user.interviewScore = avgScore;
    user.videoSummary = summaryText;
    await user.save();
    await updateReadiness(user);

    res.json({
      results,
      interviewScore: avgScore,
      readiness: user.readiness,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to score interview." });
  }
});

module.exports = router;
