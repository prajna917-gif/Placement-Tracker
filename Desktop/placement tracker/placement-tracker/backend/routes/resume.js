const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const pdfParse = require("pdf-parse");
const authMiddleware = require("../middleware/auth");
const { scoreResume } = require("../utils/resumeScorer");
const User = require("../models/User");
const { updateReadiness } = require("../utils/readiness");

const router = express.Router();

const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = [".pdf", ".txt"];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) cb(null, true);
    else cb(new Error("Only PDF or TXT files are allowed."));
  },
});

router.post("/upload", authMiddleware, upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded." });

    const ext = path.extname(req.file.originalname).toLowerCase();
    let text = "";

    if (ext === ".pdf") {
      const buffer = fs.readFileSync(req.file.path);
      const data = await pdfParse(buffer);
      text = data.text;
    } else {
      text = fs.readFileSync(req.file.path, "utf-8");
    }

    if (!text || text.trim().length < 20) {
      return res.status(400).json({ error: "Couldn't read enough text from this file." });
    }

    const { score, feedback } = scoreResume(text);

    const user = await User.findByPk(req.userId);
    user.resumeScore = score;
    user.resumeFeedback = feedback;
    user.resumeFileName = req.file.originalname;
    await user.save();
    await updateReadiness(user);

    res.json({
      resumeScore: score,
      resumeFeedback: feedback,
      readiness: user.readiness,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to process resume." });
  }
});

module.exports = router;
