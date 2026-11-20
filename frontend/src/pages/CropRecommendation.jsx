
import { useState, useEffect } from "react";
import CropDetails from "../components/CropDetails";
import cropDetails from "../data/cropDetails";
import { getWeather } from "../services/weatherService";
import WeatherCard from "../components/WeatherCard";
import { recommendCrops } from "../services/cropRecommendationService";
import { telanganaDistricts } from "../data/telanganaDistricts";

// English values are sent to the weather API; Telugu is only the visible label.
const districts = telanganaDistricts;



// Soil types
const soilTypes = [
  { en: "Red Sandy Soil", te: "ఎర్ర ఇసుక నేల" },
  { en: "Red Loamy Soil", te: "ఎర్ర లోమీ నేల" },
  { en: "Red Gravelly Soil", te: "ఎర్ర గులకరాళ్ల నేల" },
  { en: "Black Cotton Soil", te: "నల్ల రేగడి నేల" },
  { en: "Shallow Black Soil", te: "పలుచని నల్ల నేల" },
  { en: "Deep Black Soil", te: "లోతైన నల్ల నేల" },
  { en: "Chalka Soil", te: "చల్కా నేల" },
  { en: "Dubba Soil", te: "దుబ్బ నేల" },
  { en: "Sandy Soil", te: "ఇసుక నేల" },
  { en: "Alluvial Soil", te: "ఒండ్రు నేల" },
  { en: "Lateritic Soil", te: "లేటరైట్ నేల" },
  {
    en: "Mixed Red and Black Soil",
    te: "ఎర్ర మరియు నల్ల నేలల మిశ్రమం",
  },
];

// Translations
const translations = {
  en: {
    title: "Crop Recommendation",
    subtitle: "Select your farming conditions",
    district: "Select District (Optional)",
    soil: "Select Soil Type",
    season: "Select Farming Season",
    water: "Water Availability",
    chooseDistrict: "Skip district / Use without location",
    chooseSoil: "Choose your soil type",
    continue: "Get Crop Recommendations",
    kharif: "Kharif (Monsoon)",
    rabi: "Rabi (Winter)",
    summer: "Summer",
    rainfed: "Rainfed",
    limited: "Limited Irrigation",
    good: "Good Irrigation",
    weatherMode:
      "Weather-based mode: Your selected district will be used to retrieve weather information.",
    generalMode:
      "General mode: You can get recommendations without selecting a district or retrieving weather data.",
    results: "Recommended Crops",
    withWeather:
      "Recommendations consider your soil, season, water availability and available weather information.",
    withoutWeather:
      "Recommendations consider your soil, season and water availability. Location and weather information are not included.",
    noResults:
      "No matching crops found. Try changing your farming conditions.",
    score: "Suitability points",
    reasons: "Recommendation Reasons",
    disclaimer:
      "These are preliminary rule-based suitability points, not guaranteed yields or scientifically validated probabilities. Consult local agricultural experts before planting.",
  },

  te: {
    title: "పంట సిఫార్సు",
    subtitle: "మీ వ్యవసాయ పరిస్థితులను ఎంచుకోండి",
    district: "జిల్లాను ఎంచుకోండి (ఐచ్ఛికం)",
    soil: "నేల రకాన్ని ఎంచుకోండి",
    season: "పంట కాలాన్ని ఎంచుకోండి",
    water: "నీటి లభ్యత",
    chooseDistrict: "జిల్లా వద్దు / స్థానం లేకుండా కొనసాగించండి",
    chooseSoil: "మీ నేల రకాన్ని ఎంచుకోండి",
    continue: "పంట సిఫార్సులను పొందండి",
    kharif: "ఖరీఫ్ (వర్షాకాలం)",
    rabi: "రబీ (శీతాకాలం)",
    summer: "వేసవి",
    rainfed: "వర్షాధారం",
    limited: "పరిమిత నీటిపారుదల",
    good: "మంచి నీటిపారుదల",
    weatherMode:
      "వాతావరణ ఆధారిత విధానం: మీరు ఎంచుకున్న జిల్లా వాతావరణ సమాచారం కోసం ఉపయోగించబడుతుంది.",
    generalMode:
      "సాధారణ విధానం: జిల్లా లేదా వాతావరణ సమాచారం లేకుండానే పంట సిఫార్సులు పొందవచ్చు.",
    results: "సిఫార్సు చేసిన పంటలు",
    withWeather:
      "నేల, పంట కాలం, నీటి లభ్యత మరియు అందుబాటులో ఉన్న వాతావరణ సమాచారం ఆధారంగా సిఫార్సులు.",
    withoutWeather:
      "నేల, పంట కాలం మరియు నీటి లభ్యత ఆధారంగా సిఫార్సులు. స్థానం మరియు వాతావరణ సమాచారం ఉపయోగించబడలేదు.",
    noResults:
      "సరిపడే పంటలు కనుగొనబడలేదు. మీ వ్యవసాయ పరిస్థితులను మార్చి ప్రయత్నించండి.",
    score: "అనుకూలత పాయింట్లు",
    reasons: "సిఫార్సు కారణాలు",
    disclaimer:
      "ఇవి ప్రాథమిక నియమాల ఆధారంగా రూపొందించిన అనుకూలత పాయింట్లు మాత్రమే. నాటే ముందు స్థానిక వ్యవసాయ నిపుణులను సంప్రదించండి.",
  },
};

export default function CropRecommendation() {
  // Farmer selections
  const [language, setLanguage] = useState("en");
  const [district, setDistrict] = useState("");
  const [soil, setSoil] = useState("");
  const [season, setSeason] = useState("Kharif");
  const [water, setWater] = useState("Rainfed");

  // Weather states
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");
  const [weatherRetry, setWeatherRetry] = useState(0);

  // Recommendation states
  const [recommendations, setRecommendations] = useState([]);
  const [showRecommendations, setShowRecommendations] =
    useState(false);
  const [usedWeather, setUsedWeather] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState(null);

  const t = translations[language];

  // Retry weather request
  const retryWeather = () => {
    setWeatherRetry((previous) => previous + 1);
  };

  // Fetch weather only when district is selected
  useEffect(() => {
    let cancelled = false;

    if (!district) {
      setWeather(null);
      setWeatherError("");
      setWeatherLoading(false);

      return () => {
        cancelled = true;
      };
    }

    const loadWeather = async () => {
      setWeatherLoading(true);
      setWeatherError("");
      setWeather(null);

      // Clear old recommendations when district changes
      setRecommendations([]);
      setShowRecommendations(false);

      try {
        const data = await getWeather(district);

        if (!cancelled) {
          setWeather(data);
        }
      } catch (error) {
        console.error("Weather fetching failed:", error);

        if (!cancelled) {
          setWeather(null);
          setWeatherError(
            error.response?.data?.message ||
              error.message ||
              "Unable to load weather information."
          );
        }
      } finally {
        if (!cancelled) {
          setWeatherLoading(false);
        }
      }
    };

    loadWeather();

    return () => {
      cancelled = true;
    };
  }, [district, weatherRetry]);

  // Get crop recommendations
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!soil) {
      alert(
        language === "en"
          ? "Please select a soil type."
          : "దయచేసి నేల రకాన్ని ఎంచుకోండి."
      );
      return;
    }

    // Weather is optional
    const weatherData = district ? weather : null;

    const results = recommendCrops({
      soil,
      season,
      water,
      weather: weatherData,
    });

    setRecommendations(results);
    setUsedWeather(Boolean(weatherData));
    setShowRecommendations(true);

    console.log("Farmer selections:", {
      district: district || "Not selected",
      soil,
      season,
      water,
    });

    console.log("Crop recommendations:", results);
  };

  const handleDistrictChange = (value) => {
    setDistrict(value);
    setWeather(null);
    setWeatherError("");
    setRecommendations([]);
    setShowRecommendations(false);
  };

  return (
    <div className="w-full">
      <div className="mx-auto max-w-6xl">

        {/* Page heading */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-emerald-50 to-white p-5 sm:p-7">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-emerald-950">
              {t.title}
            </h1>

            <p className="mt-2 text-gray-600">
              {t.subtitle}
            </p>
          </div>

          {/* Language selection */}
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white p-2 text-sm"
          >
            <option value="en">English</option>
            <option value="te">తెలుగు</option>
          </select>
        </div>

        {/* Farmer details form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm sm:p-7"
        >
          {/* Optional district */}
          <div>
            <label className="mb-2 block font-medium">
              {t.district}
            </label>

            <select
              value={district}
              onChange={(e) =>
                handleDistrictChange(e.target.value)
              }
              className="w-full rounded-xl border border-slate-200 bg-white p-3 text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            >
              <option value="">
                {t.chooseDistrict}
              </option>

              {districts.map((item) => (
                <option key={item.en} value={item.en}>
                  {language === "te" ? item.te : item.en}
                </option>
              ))}
            </select>
          </div>

          {/* Mode information */}
          <div
            className={`rounded-lg p-4 text-sm ${
              district
                ? "bg-green-50 text-green-800"
                : "bg-blue-50 text-blue-800"
            }`}
          >
            {district ? t.weatherMode : t.generalMode}
          </div>

          {/* Soil selection */}
          <div>
            <label className="mb-2 block font-medium">
              {t.soil}
            </label>

            <select
              value={soil}
              onChange={(e) => {
                setSoil(e.target.value);
                setShowRecommendations(false);
              }}
              required
              className="w-full rounded-xl border border-slate-200 bg-white p-3 text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            >
              <option value="">
                {t.chooseSoil}
              </option>

              {soilTypes.map((item) => (
                <option key={item.en} value={item.en}>
                  {language === "en"
                    ? `${item.en} (${item.te})`
                    : `${item.te} (${item.en})`}
                </option>
              ))}
            </select>
          </div>

          {/* Season selection */}
          <div>
            <label className="mb-2 block font-medium">
              {t.season}
            </label>

            <select
              value={season}
              onChange={(e) => {
                setSeason(e.target.value);
                setShowRecommendations(false);
              }}
              className="w-full rounded-xl border border-slate-200 bg-white p-3 text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            >
              <option value="Kharif">{t.kharif}</option>
              <option value="Rabi">{t.rabi}</option>
              <option value="Summer">{t.summer}</option>
            </select>
          </div>

          {/* Water availability */}
          <div>
            <label className="mb-2 block font-medium">
              {t.water}
            </label>

            <select
              value={water}
              onChange={(e) => {
                setWater(e.target.value);
                setShowRecommendations(false);
              }}
              className="w-full rounded-xl border border-slate-200 bg-white p-3 text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            >
              <option value="Rainfed">{t.rainfed}</option>
              <option value="Limited Irrigation">
                {t.limited}
              </option>
              <option value="Good Irrigation">
                {t.good}
              </option>
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-700 p-3.5 font-semibold text-white shadow-sm transition hover:bg-emerald-800"
          >
            {t.continue}
          </button>
        </form>

        {/* Weather information */}
        {district && (
          <WeatherCard
            weather={weather}
            language={language}
            loading={weatherLoading}
            error={weatherError}
            onRetry={retryWeather}
          />
        )}

       
{/* Crop recommendation results */}
{showRecommendations && (
  <div className="mt-8 space-y-5">

    <div>
      <h2 className="text-2xl font-bold text-green-800">
        {t.results}
      </h2>

      <p className="mt-2 text-sm text-gray-600">
        {usedWeather ? t.withWeather : t.withoutWeather}
      </p>
    </div>

    {recommendations.length === 0 ? (
      <div className="rounded-xl bg-yellow-50 p-5 text-yellow-800">
        {t.noResults}
      </div>
    ) : (
      <div className="grid gap-4 md:grid-cols-2">

        {recommendations.map((crop) => (
          <div
            key={crop.name}
            className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xl font-bold text-green-800">
                {crop.name}
              </h3>

              <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800">
                {crop.score}/100
              </span>
            </div>

            <p className="mt-1 text-lg text-gray-600">
              {crop.telugu}
            </p>

            <p className="mt-3 text-sm text-gray-700">
              {crop.description}
            </p>

            <div className="mt-4">
              <h4 className="font-semibold text-gray-800">
                {t.reasons}
              </h4>

              <ul className="mt-2 space-y-2">
                {crop.reasons.map((reason, index) => (
                  <li
                    key={index}
                    className="text-sm text-gray-600"
                  >
                    ✓ {reason}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => setSelectedCrop(crop)}
              className="mt-4 rounded-lg bg-green-700 px-4 py-2 text-white hover:bg-green-800"
            >
              View Details
            </button>
          </div>
        ))}

      </div>
    )}
    {/* Crop details popup - render only once */}
    {selectedCrop && (
      <CropDetails
        crop={selectedCrop}
        details={cropDetails[selectedCrop.name]}
        onClose={() => setSelectedCrop(null)}
      />
    )}

    <p className="text-xs text-gray-500">
      {t.disclaimer}
    </p>

  </div>
)}


      </div>
    </div>
  );
}
