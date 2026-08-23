require("dotenv").config();

const mongoose = require("mongoose");

const MONGO_URL = process.env.MONGO_URL;

if (!MONGO_URL) {
  console.error("❌ MONGO_URL is not defined in .env");
  process.exit(1);
}

mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("✅ MongoDB connected successfully");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });

const db = mongoose.connection;

db.on("connected", () => {
  console.log("✅ Mongoose is connected");
});

db.on("error", (err) => {
  console.error("❌ Mongoose connection error:", err.message);
});

db.on("disconnected", () => {
  console.log("⚠️ Mongoose is disconnected");
});

module.exports = db;