const { Sequelize } = require("sequelize");
const path = require("path");
require("dotenv").config();

// Using SQLite so there's zero database setup required.
// If you later want Postgres, swap this block for the Postgres config
// you already had (dialect: "postgres", host/user/pass from .env).
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: path.join(__dirname, "..", "database.sqlite"),
  logging: false,
});

sequelize
  .authenticate()
  .then(() => console.log("Connected to SQLite database"))
  .catch((err) => console.error("DB connection error:", err));

module.exports = sequelize;
