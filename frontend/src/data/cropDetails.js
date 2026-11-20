
const cropDetails = {
  Paddy: {
    name: "Paddy",
    telugu: "వరి",
    description: "Paddy is an important food crop cultivated for rice production.",
    duration: "110–150 days (variety dependent)",
    waterRequirement: "High",
    seasons: ["Kharif", "Rabi"],
    soils: ["Clay", "Loamy", "Alluvial"],
    tips: [
      "Use healthy and certified seeds.",
      "Prepare a well-levelled field.",
      "Maintain suitable water levels.",
      "Monitor weeds, pests and diseases regularly.",
      "Harvest when the crop reaches maturity."
    ]
  },

  Cotton: {
    name: "Cotton",
    telugu: "పత్తి",
    description: "Cotton is an important commercial crop used for fibre production.",
    duration: "150–180 days (variety dependent)",
    waterRequirement: "Medium",
    seasons: ["Kharif"],
    soils: ["Black Cotton Soil", "Red Loamy Soil"],
    tips: [
      "Use suitable cotton varieties.",
      "Ensure proper field drainage.",
      "Monitor sucking pests regularly.",
      "Avoid excessive irrigation.",
      "Pick mature cotton at suitable intervals."
    ]
  },

  Maize: {
    name: "Maize",
    telugu: "మొక్కజొన్న",
    description: "Maize is a cereal crop used for food, feed and other purposes.",
    duration: "90–120 days (variety dependent)",
    waterRequirement: "Medium",
    seasons: ["Kharif", "Rabi"],
    soils: ["Red Loamy Soil", "Black Cotton Soil"],
    tips: [
      "Choose quality seeds.",
      "Maintain suitable spacing.",
      "Avoid waterlogging.",
      "Monitor fall armyworm and other pests.",
      "Harvest when cobs mature."
    ]
  },

  Groundnut: {
    name: "Groundnut",
    telugu: "వేరుశనగ",
    description: "Groundnut is an oilseed crop that develops its pods underground.",
    duration: "100–130 days (variety dependent)",
    waterRequirement: "Medium",
    seasons: ["Kharif", "Rabi"],
    soils: ["Red Sandy Soil", "Red Loamy Soil"],
    tips: [
      "Choose well-drained soil.",
      "Use healthy seeds.",
      "Maintain adequate soil moisture.",
      "Monitor leaf diseases.",
      "Harvest when pods mature."
    ]
  },

  "Red Gram": {
    name: "Red Gram",
    telugu: "కందులు",
    description: "Red gram is a pulse crop commonly cultivated during Kharif.",
    duration: "150–180 days (variety dependent)",
    waterRequirement: "Low to Medium",
    seasons: ["Kharif"],
    soils: ["Red Loamy Soil", "Black Cotton Soil"],
    tips: [
      "Use suitable locally recommended varieties.",
      "Avoid waterlogged fields.",
      "Monitor pod borers.",
      "Maintain suitable plant spacing.",
      "Harvest when most pods mature."
    ]
  },

  "Green Gram": {
    name: "Green Gram",
    telugu: "పెసలు",
    description: "Green gram is a short-duration pulse crop.",
    duration: "60–75 days (variety dependent)",
    waterRequirement: "Low to Medium",
    seasons: ["Kharif", "Summer"],
    soils: ["Red Sandy Soil", "Red Loamy Soil"],
    tips: [
      "Use quality seeds.",
      "Select well-drained fields.",
      "Avoid excessive irrigation.",
      "Monitor yellow mosaic disease.",
      "Harvest mature pods on time."
    ]
  },

  Soybean: {
    name: "Soybean",
    telugu: "సోయాబీన్",
    description: "Soybean is an important oilseed and protein-rich pulse crop.",
    duration: "90–120 days (variety dependent)",
    waterRequirement: "Medium",
    seasons: ["Kharif"],
    soils: ["Black Cotton Soil", "Red Loamy Soil"],
    tips: [
      "Use recommended soybean varieties.",
      "Ensure proper drainage.",
      "Maintain suitable plant population.",
      "Monitor pests and diseases.",
      "Harvest when pods mature."
    ]
  }
};

export default cropDetails;
