
# Server (Node.js + Express)

## Setup
1. Copy `.env.example` to `.env` and fill the values (MONGODB_URI, YT_API_KEY).
2. `cd server`
3. `npm install`
4. `npm run seed`   # optional - inserts 10 video IDs into your MongoDB collection
5. `npm start`

## Endpoint
GET /videos
Returns JSON array of videos (enriched via YouTube Data API).

Notes:
- The server reads videoIds from MongoDB collection `videos` in DB `video_db`.
- Replace MONGODB_URI in your .env with your connection string.
