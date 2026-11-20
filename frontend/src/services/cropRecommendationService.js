
const cropDatabase = [
  {
    name: "Paddy",
    telugu: "వరి",
    seasons: ["Kharif", "Rabi"],
    soils: [
      "Red Loamy Soil",
      "Alluvial Soil",
      "Black Cotton Soil",
      "Chalka Soil",
    ],
    water: ["Good Irrigation"],
    minTemp: 20,
    maxTemp: 35,
    minRain: 100,
    description:
      "Requires reliable water availability and suitable field conditions.",
  },
  {
    name: "Cotton",
    telugu: "పత్తి",
    seasons: ["Kharif"],
    soils: [
      "Black Cotton Soil",
      "Deep Black Soil",
      "Red Loamy Soil",
    ],
    water: ["Rainfed", "Limited Irrigation"],
    minTemp: 21,
    maxTemp: 35,
    minRain: 50,
    description:
      "Generally suitable for well-drained black soils and warm conditions.",
  },
  {
    name: "Maize",
    telugu: "మొక్కజొన్న",
    seasons: ["Kharif", "Rabi"],
    soils: [
      "Red Sandy Soil",
      "Red Loamy Soil",
      "Black Cotton Soil",
      "Alluvial Soil",
    ],
    water: ["Rainfed", "Limited Irrigation", "Good Irrigation"],
    minTemp: 18,
    maxTemp: 32,
    minRain: 40,
    description:
      "Can grow in several well-drained soils with adequate moisture.",
  },
  {
    name: "Groundnut",
    telugu: "వేరుశనగ",
    seasons: ["Kharif", "Rabi"],
    soils: [
      "Red Sandy Soil",
      "Red Loamy Soil",
      "Sandy Soil",
    ],
    water: ["Rainfed", "Limited Irrigation"],
    minTemp: 20,
    maxTemp: 33,
    minRain: 50,
    description:
      "Prefers loose, well-drained soil and adequate moisture.",
  },
  {
    name: "Red Gram",
    telugu: "కందులు",
    seasons: ["Kharif"],
    soils: [
      "Red Sandy Soil",
      "Red Loamy Soil",
      "Black Cotton Soil",
    ],
    water: ["Rainfed", "Limited Irrigation"],
    minTemp: 20,
    maxTemp: 35,
    minRain: 50,
    description:
      "A pulse crop commonly grown under rainfed conditions.",
  },
  {
    name: "Green Gram",
    telugu: "పెసలు",
    seasons: ["Kharif", "Summer"],
    soils: [
      "Red Sandy Soil",
      "Red Loamy Soil",
      "Sandy Soil",
    ],
    water: ["Rainfed", "Limited Irrigation"],
    minTemp: 20,
    maxTemp: 35,
    minRain: 30,
    description:
      "A short-duration pulse crop suited to well-drained soils.",
  },
  {
    name: "Soybean",
    telugu: "సోయాబీన్",
    seasons: ["Kharif"],
    soils: [
      "Black Cotton Soil",
      "Deep Black Soil",
      "Red Loamy Soil",
    ],
    water: ["Rainfed", "Limited Irrigation"],
    minTemp: 20,
    maxTemp: 32,
    minRain: 50,
    description:
      "Requires suitable moisture and well-drained soil conditions.",
  },
];

export const recommendCrops = ({
  soil,
  season,
  water,
  weather,
}) => {
  if (!soil || !season || !water) {
    return [];
  }

  const temperature = Number(weather?.current?.temperature_2m);

  const rainfall = Number(
    weather?.forecast?.precipitation_sum?.[0]
  );

  const hasTemperature = Number.isFinite(temperature);
  const hasRainfall = Number.isFinite(rainfall);

  return cropDatabase
    .map((crop) => {
      let score = 0;
      const reasons = [];

      // Soil suitability
      if (crop.soils.includes(soil)) {
        score += 40;
        reasons.push("Soil type matches the crop requirements.");
      }

      // Season suitability
      if (crop.seasons.includes(season)) {
        score += 25;
        reasons.push("Suitable season.");
      }

      // Water suitability
      if (crop.water.includes(water)) {
        score += 20;
        reasons.push("Water availability is suitable.");
      }

      // Temperature suitability
      if (hasTemperature) {
        if (
          temperature >= crop.minTemp &&
          temperature <= crop.maxTemp
        ) {
          score += 15;
          reasons.push("Current temperature is within the selected range.");
        } else {
          reasons.push("Current temperature is outside the selected range.");
        }
      }

      // Rainfall information
      if (hasRainfall) {
        if (rainfall >= crop.minRain) {
          reasons.push("Forecast rainfall meets the basic rainfall threshold.");
        } else {
          reasons.push("Forecast rainfall is below the basic rainfall threshold.");
        }
      }

      return {
        ...crop,
        score,
        reasons,
      };
    })
    .filter((crop) => crop.score > 0)
    .sort((a, b) => b.score - a.score);
};
