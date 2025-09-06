/*
Seed script to insert 10 YouTube video IDs into MongoDB collection `videos`.
Make sure you have MONGODB_URI in .env file before running.
*/

const mongoose = require("mongoose");
require("dotenv").config();

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Please set MONGODB_URI in .env before running seed");
  process.exit(1);
}

// Video schema
const videoSchema = new mongoose.Schema({
  videoId: { type: String, required: true },
  insertedAt: { type: Date, default: Date.now },
});

const Video = mongoose.model("Video", videoSchema);

const sampleIds = [
  "269JKgNb8Ak", // SonicGang video
  "Y3ZVArM3cs",
  "SVRH-pBw0cc",
  "E16WhXcIghM",
  "e-ORhEE9VVg",
  "kXYiU_JCYtU",
  "V-_O7nl0Ii0",
  "9bZkp7q19f0",
  "RgKAFK5djSk",
  "2Vv-BfVoq4g",
];

async function run() {
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      dbName: process.env.MONGODB_DB || "video_db",
    });

    // Clear existing
    await Video.deleteMany({});
    // Insert sample IDs
    const docs = sampleIds.map((id) => ({ videoId: id }));
    await Video.insertMany(docs);

    console.log("Inserted sample video IDs successfully");
    process.exit(0);
  } catch (err) {
    console.error(" Error inserting videos:", err);
    process.exit(1);
  }
}

run();
