
const axios = require("axios");

const getWeatherByDistrict = async (district) => {
  // Find the district location
  const locationResponse = await axios.get(
    "https://geocoding-api.open-meteo.com/v1/search",
    {
      params: {
        name: `${district}, Telangana`,
        count: 10,
        language: "en",
        format: "json",
      },
      timeout: 15000,
    }
  );

  const locations = locationResponse.data.results || [];

  // Prefer a result in Telangana, India
  const location = locations.find(
    (item) =>
      item.country_code === "IN" &&
      (
        item.admin1?.toLowerCase().includes("telangana") ||
        item.admin2?.toLowerCase().includes(district.toLowerCase())
      )
  ) || locations.find(
    (item) => item.country_code === "IN"
  );

  if (!location) {
    throw new Error("District location not found");
  }

  // Get weather using the location coordinates
  const weatherResponse = await axios.get(
    "https://api.open-meteo.com/v1/forecast",
    {
      params: {
        latitude: location.latitude,
        longitude: location.longitude,
        current:
          "temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m",
        daily:
          "temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max",
        forecast_days: 3,
        timezone: "Asia/Kolkata",
      },
      timeout: 15000,
    }
  );

  return {
    location: {
      district,
      latitude: location.latitude,
      longitude: location.longitude,
    },
    current: weatherResponse.data.current,
    forecast: weatherResponse.data.daily,
  };
};

module.exports = { getWeatherByDistrict };
