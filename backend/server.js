
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const marketRoutes = require("./routes/marketRoutes");
const weatherRoutes = require("./routes/weatherRoutes");

const app = express();

const allowedOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        allowedOrigins.length === 0 ||
        allowedOrigins.includes(origin)
      ) {
        return callback(null, true);
      }

      return callback(new Error("Origin is not allowed by CORS"));
    },
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to AgriMarket API",
    status: "Running",
    mode: "Direct Government API",
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "agrimarket-api",
  });
});

app.use("/api/weather", weatherRoutes);
app.use("/api/markets", marketRoutes);

// Local development: start the normal Express server.
// Vercel imports and uses the exported app.
if (require.main === module) {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AgriMarket server running on port ${PORT}`);
    console.log("MongoDB disabled; using direct Government API mode");
  });
}

module.exports = app;
