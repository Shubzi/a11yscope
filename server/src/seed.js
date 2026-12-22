require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env")
});

const connectDB = require("./config/db");
const Finding = require("./models/Finding");
const findings = require("./data/findings");

async function seedDatabase() {
  try {
    await connectDB();

    for (const finding of findings) {
      await Finding.updateOne(
        { id: finding.id },
        { $set: finding },
        { upsert: true }
      );
    }

    console.log("Five audit findings saved to MongoDB!");
  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    const mongoose = require("mongoose");
    await mongoose.disconnect();
  }
}

seedDatabase();