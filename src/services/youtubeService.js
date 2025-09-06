const axios = require("axios");
const YT_API_KEY = process.env.YT_API_KEY;

if (!YT_API_KEY) {
  console.warn("YT_API_KEY not found in environment. You must set it in .env");
}

async function fetchMetadataForIds(videoIds = []) {
  if (!videoIds.length) return [];
  const idsParam = videoIds.join(",");
  const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails&id=${idsParam}&key=${YT_API_KEY}`;
  const resp = await axios.get(url);
  const items = resp.data.items || [];

  const map = {};
  items.forEach((it) => {
    const dur =
      it.contentDetails && it.contentDetails.duration
        ? it.contentDetails.duration
        : null;
    map[it.id] = {
      title: it.snippet.title,
      channelTitle: it.snippet.channelTitle,
      thumbnails: it.snippet.thumbnails,
      duration: dur,
    };
  });

  return videoIds.map((id) => ({
    videoId: id,
    metadata: map[id] || null,
  }));
}

module.exports = { fetchMetadataForIds };
