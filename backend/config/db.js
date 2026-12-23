
const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB...");

    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 20000,
      connectTimeoutMS: 20000,
      socketTimeoutMS: 45000,
      maxPoolSize: 5,
      minPoolSize: 0,
      retryReads: true,
      retryWrites: true,
    });

    console.log("MongoDB Connected Successfully!");
    console.log("Database Name:", mongoose.connection.name);

    mongoose.connection.on("disconnected", () => {
      console.log("MongoDB Disconnected!");
    });

    mongoose.connection.on("error", (error) => {
      console.log("MongoDB Error:", error.message);
    });

  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    throw error;
  }
};

module.exports = connectDB;
