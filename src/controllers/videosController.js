const { connect } = require("../config/db");
const { fetchMetadataForIds } = require("../services/youtubeService");

async function getVideos(req, res) {
  try {
    const db = await connect();
    const coll = db.collection("videos");

    const docs = await coll.find({}).limit(10).toArray();
    const ids = docs.map((d) => d.videoId).filter(Boolean);

    const enriched = await fetchMetadataForIds(ids);

    const result = enriched.map((e) => {
      const original = docs.find((d) => d.videoId === e.videoId) || {};
      return {
        _id: original._id,
        ...e,
        storedAt: original._createdAt || null,
      };
    });

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

module.exports = { getVideos };
