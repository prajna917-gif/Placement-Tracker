const { DataTypes } = require("sequelize");
const sequelize = require("./index");

const User = sequelize.define("User", {
  name: DataTypes.STRING,
  email: { type: DataTypes.STRING, unique: true },
  passwordHash: DataTypes.STRING,
  shareId: DataTypes.STRING,

  // Resume feature
  resumeScore: { type: DataTypes.INTEGER, defaultValue: null },
  resumeFeedback: { type: DataTypes.TEXT, defaultValue: null },
  resumeFileName: { type: DataTypes.STRING, defaultValue: null },

  // Mock interview feature
  interviewScore: { type: DataTypes.INTEGER, defaultValue: null },
  videoSummary: { type: DataTypes.TEXT, defaultValue: null },

  // Overall readiness (calculated)
  readiness: { type: DataTypes.INTEGER, defaultValue: 0 },
});

module.exports = User;
