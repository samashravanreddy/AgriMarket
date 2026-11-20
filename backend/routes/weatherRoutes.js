
const express = require("express");
const router = express.Router();

const {
  getWeatherByDistrict,
} = require("../services/weatherService");

router.get("/", async (req, res) => {
  try {
    const { district } = req.query;

    if (!district) {
      return res.status(400).json({
        success: false,
        message: "District is required",
      });
    }

    const weather = await getWeatherByDistrict(district);

    res.json({
      success: true,
      source: "Open-Meteo",
      data: weather,
    });
  } catch (error) {
    console.error("Weather API error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch weather information",
    });
  }
});

module.exports = router;
