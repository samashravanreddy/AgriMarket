
import { useState } from "react";
import cropCalendar from "../data/cropCalendar";

function CropCalendar() {
  const [selectedSeason, setSelectedSeason] = useState("All");
  const [language, setLanguage] = useState("en");

  const seasons = ["All", "Kharif", "Rabi", "Summer"];
  const labels = language === "te"
    ? {
        title: "తెలంగాణ పంటల క్యాలెండర్",
        subtitle: "సీజన్ ఆధారంగా విత్తే మరియు కోత కాలాలను చూడండి.",
        all: "అన్ని సీజన్లు",
        Kharif: "ఖరీఫ్",
        Rabi: "రబీ",
        Summer: "వేసవి",
        sowing: "విత్తే కాలం",
        harvesting: "కోత కాలం",
        duration: "పంట వ్యవధి",
        note: "ఇవి సూచనాత్మక కాలాలు మాత్రమే. స్థానిక వ్యవసాయ అధికారులు మరియు తాజా వ్యవసాయ సూచనల ద్వారా తేదీలను నిర్ధారించుకోండి."
      }
    : {
        title: "Telangana Crop Calendar",
        subtitle: "Explore sowing and harvesting periods by season.",
        all: "All Seasons",
        Kharif: "Kharif",
        Rabi: "Rabi",
        Summer: "Summer",
        sowing: "Sowing period",
        harvesting: "Harvesting period",
        duration: "Crop duration",
        note: "These are indicative periods. Confirm local sowing dates with agricultural officers and current advisories."
      };

  const filteredCrops =
    selectedSeason === "All"
      ? cropCalendar
      : cropCalendar.filter(
          (crop) => crop.season === selectedSeason
        );

  return (
    <div className="w-full space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-emerald-900 to-green-700 p-6 text-white shadow-sm sm:p-8">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-emerald-200">
            AgriMarket · Telangana
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {labels.title}
          </h2>
          <p className="mt-2 text-sm text-emerald-50">
            {labels.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setLanguage(language === "en" ? "te" : "en")}
          className="rounded-xl border border-white/30 bg-white px-4 py-2.5 text-sm font-bold text-emerald-900"
        >
          {language === "en" ? "తెలుగు" : "English"}
        </button>
      </section>

      {/* Season buttons */}
      <div className="mb-6 flex flex-wrap gap-2">
        {seasons.map((season) => (
          <button
            key={season}
            type="button"
            onClick={() => setSelectedSeason(season)}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              selectedSeason === season
                ? "bg-emerald-700 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-emerald-50"
            }`}
          >
            {season === "All" ? labels.all : labels[season]}
          </button>
        ))}
      </div>

      {/* Crop cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredCrops.map((crop, index) => (
          <div
            key={`${crop.name}-${crop.season}-${index}`}
            className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-emerald-900">
                  {language === "en" ? crop.name : crop.telugu}
                </h3>
                {language === "te" && (
                  <p className="text-xs text-slate-500">{crop.name}</p>
                )}
                <p className="text-gray-500">{crop.telugu}</p>
              </div>

              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                {crop.season}
              </span>
            </div>

            <div className="mt-5 space-y-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  {labels.sowing}
                </p>
                <p>{crop.sowing}</p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  {labels.harvesting}
                </p>
                <p>{crop.harvesting}</p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  {labels.duration}
                </p>
                <p>{crop.duration}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-5 rounded-xl bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
        These are indicative periods. Confirm local sowing dates
        with agricultural officers and current advisories.
      </p>
    </div>
  );
}

export default CropCalendar;
