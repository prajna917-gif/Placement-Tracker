// backend/models/User.js
const { DataTypes } = require("sequelize");
const sequelize = require("./index");

const User = sequelize.define("User", {
  name: DataTypes.STRING,
  email: { type: DataTypes.STRING, unique: true },
  passwordHash: DataTypes.STRING,
  shareId: DataTypes.STRING,

  // 👇 Add these new fields for the Placement Tracker features
  resumeScore: DataTypes.INTEGER,       // Resume AI score (0–100)
  resumeFeedback: DataTypes.STRING,     // Short text feedback from AI
  videoSummary: DataTypes.STRING,       // Mock interview feedback summary
  readiness: DataTypes.INTEGER          // Calculated overall readiness %
});

module.exports = User;
