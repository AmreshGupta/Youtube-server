const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const videosRoute = require("./routes/videos");
const { connect } = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/videos", videosRoute);

const PORT = process.env.PORT || 4000;

app.listen(PORT, async () => {
  try {
    await connect();
    console.log(`Server listening on port ${PORT}`);
  } catch (err) {
    console.error("Failed to connect to DB on start", err);
  }
});
