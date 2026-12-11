const mongoose = require("mongoose");

async function connection() {
  try {
    await mongoose.connect(process.env.MONGODBURL);
    console.log("MongoDB connected");
  } catch (error) {
    console.log("MongoDB connection failed:", error);
  }
}

module.exports = connection;