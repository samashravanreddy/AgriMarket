const express = require("express");
const cors = require("cors");
require("dotenv").config();

const marketRoutes = require("./routes/marketRoutes");
const weatherRoutes = require("./routes/weatherRoutes");

const app = express();

// Set FRONTEND_URL on the hosting provider to your deployed Vercel URL.
// Multiple origins can be comma-separated. If unset, CORS remains open for initial setup.
const allowedOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Origin is not allowed by CORS"));
  }
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to AgriMarket API",
    status: "Running",
    mode: "Direct Government API"
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "agrimarket-api" });
});

app.use("/api/weather", weatherRoutes);
app.use("/api/markets", marketRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`AgriMarket server running on port ${PORT}`);
  console.log("MongoDB disabled; using direct Government API mode");
});
