
const express = require("express");
const router = express.Router();

const {
  getMarketPrices
} = require("../services/marketService");

// GET /api/markets/prices
// Fetch directly from data.gov.in
router.get("/prices", async (req, res) => {
  try {
    const { district, commodity, offset } = req.query;

    const data = await getMarketPrices({
      district,
      commodity,
      offset: Number(offset) || 0
    });

    res.json({
      success: true,
      source: data.source || "AGMARKNET 2.0",
      total: Number(data.total) || 0,
      count: (data.records || []).length,
      records: data.records || []
    });

  } catch (error) {
    console.error(
      "Government API error:",
      error.response?.data || error.message
    );

    res.status(500).json({
      success: false,
      message: "Unable to fetch government market prices. Please try again later."
    });
  }
});


// GET /api/markets/trends
// Calculate trends directly from government API data
router.get("/trends", async (req, res) => {
  try {
    const { district, commodity } = req.query;

    const data = await getMarketPrices({
      district,
      commodity,
      offset: 0
    });

    const records = data.records || [];

    const grouped = {};

    for (const record of records) {
      const date = record.arrival_date || record.Arrival_Date;
      const price = Number(
        record.modal_price || record.Modal_Price
      );

      const crop = record.commodity || record.Commodity;
      const area = record.district || record.District;

      if (!date || !crop || !Number.isFinite(price)) {
        continue;
      }

      const key = `${date}_${crop}_${area}`;

      if (!grouped[key]) {
        grouped[key] = {
          date,
          commodity: crop,
          district: area,
          totalPrice: 0,
          count: 0
        };
      }

      grouped[key].totalPrice += price;
      grouped[key].count++;
    }

    const trends = Object.values(grouped).map(item => ({
      date: item.date,
      commodity: item.commodity,
      district: item.district,
      averageModalPrice:
        item.totalPrice / item.count
    }));

    trends.sort((a, b) =>
      new Date(a.date) - new Date(b.date)
    );

    res.json({
      success: true,
      count: trends.length,
      trends
    });

  } catch (error) {
    console.error("Trend error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to calculate price trends"
    });
  }
});

module.exports = router;
