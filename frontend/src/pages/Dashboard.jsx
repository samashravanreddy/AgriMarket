
import { useEffect, useMemo, useState } from "react";
import { getMarketPrices } from "../services/marketService";
import MarketTable from "../components/MarketTable";
import PriceCard from "../components/Pricecard";
import PaddyVarietyInfo from "../components/PaddyVarietyInfo";
import PaddyReferencePrices from "../components/PaddyReferencePrices";
import MarketComparison from "../components/MarketComparison";

import { telanganaDistricts } from "../data/telanganaDistricts";

const districts = [
  { en: "All Districts", te: "అన్ని జిల్లాలు" },
  ...telanganaDistricts,
];

const labels = {
  en: {
    title: "Agriculture Market Dashboard",
    subtitle: "Telangana daily mandi prices",
    description: "Government-reported agricultural market information for Telangana.",
    district: "Select District",
    search: "Search crop, variety, market or district...",
    sort: "Sort prices",
    highestModal: "Highest Modal Price",
    lowestModal: "Lowest Modal Price",
    highestMax: "Highest Maximum Price",
    lowestMin: "Lowest Minimum Price",
    refresh: "Refresh Prices",
    total: "Market Records",
    crops: "Crop Types",
    markets: "Markets",
    loading: "Loading market prices...",
    noData: "No market records found.",
    marketPrices: "Market Prices",
    average: "Average Modal Price",
    source: "Source: Government of India / AGMARKNET. Check each record's arrival date before treating it as today's price.",
  },
  te: {
    title: "వ్యవసాయ మార్కెట్ డ్యాష్‌బోర్డ్",
    subtitle: "తెలంగాణ రోజువారీ మార్కెట్ ధరలు",
    description: "తెలంగాణ వ్యవసాయ మార్కెట్ ధరల సమాచారం.",
    district: "జిల్లాను ఎంచుకోండి",
    search: "పంట, రకం, మార్కెట్ లేదా జిల్లా వెతకండి...",
    sort: "ధరలను క్రమబద్ధీకరించండి",
    highestModal: "అత్యధిక మోడల్ ధర",
    lowestModal: "అత్యల్ప మోడల్ ధర",
    highestMax: "అత్యధిక గరిష్ఠ ధర",
    lowestMin: "అత్యల్ప కనిష్ఠ ధర",
    refresh: "ధరలను రిఫ్రెష్ చేయండి",
    total: "మార్కెట్ వివరాలు",
    crops: "పంట రకాలు",
    markets: "మార్కెట్లు",
    loading: "మార్కెట్ ధరలు లోడ్ అవుతున్నాయి...",
    noData: "మార్కెట్ వివరాలు లభించలేదు.",
    marketPrices: "మార్కెట్ ధరలు",
    average: "సగటు మోడల్ ధర",
    source: "మూలం: భారత ప్రభుత్వం / AGMARKNET. ధరను నేటి ధరగా భావించే ముందు రాక తేదీని పరిశీలించండి.",
  },
};

function getValue(record, ...keys) {
  for (const key of keys) {
    if (record[key] !== undefined && record[key] !== null) {
      return record[key];
    }
  }
  return "";
}

function getPrice(record, ...keys) {
  const value = getValue(record, ...keys);
  const number = Number(value);

  return Number.isFinite(number) ? number : 0;
}

export default function Dashboard() {
  const [district, setDistrict] = useState("All Districts");
  const [selectedCrop, setSelectedCrop] = useState("");
const [selectedVariety, setSelectedVariety] = useState("");
  const [sort, setSort] = useState("highestModal");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [language, setLanguage] = useState("en");

  const t = labels[language];

 
const loadPrices = async () => {
  try {
    setLoading(true);
    setError("");

    const selectedDistrict =
      district === "All Districts" ? "" : district;

    const firstPage = await getMarketPrices(selectedDistrict);

    if (!firstPage.success) {
      throw new Error(firstPage.message || "Unable to load prices");
    }

    let allRecords = [...(firstPage.records || [])];

    const total = Number(firstPage.total) || allRecords.length;
    const pageSize = 100;
    const maxRecords = 5000;

    for (
      let offset = pageSize;
      offset < total && offset < maxRecords;
      offset += pageSize
    ) {
      const page = await getMarketPrices(selectedDistrict, offset);

      if (!page.success || !page.records?.length) break;

      allRecords.push(...page.records);
    }

    setRecords(allRecords);
  } catch (err) {
    console.error("Dashboard error:", err);

    setError(
      err.response?.data?.message ||
      err.message ||
      "Unable to connect to the server"
    );
  } finally {
    setLoading(false);
  }
};


 
const cropOptions = useMemo(() => {
  const crops = records.map((record) => {
    const commodity = getValue(
      record,
      "commodity",
      "Commodity"
    );

    return String(commodity).toLowerCase().startsWith("paddy")
      ? "Paddy"
      : commodity;
  });

  return [...new Set(crops.filter(Boolean))].sort();
}, [records]);


const varietyOptions = useMemo(() => {
  if (!selectedCrop) return [];

  return [
    ...new Set(
      records
        .filter((record) => {
          const commodity = String(
            getValue(record, "commodity", "Commodity")
          ).toLowerCase();

          return selectedCrop === "Paddy"
            ? commodity.startsWith("paddy")
            : commodity === selectedCrop.toLowerCase();
        })
        .map((record) =>
          getValue(record, "variety", "Variety")
        )
        .filter(Boolean)
    ),
  ].sort();
}, [records, selectedCrop]);


  useEffect(() => {
    loadPrices();
  }, [district]);

 
const filteredRecords = useMemo(() => {
  const filtered = records.filter((record) => {
    const commodity = String(
      getValue(record, "commodity", "Commodity")
    );

    const variety = String(
      getValue(record, "variety", "Variety")
    );

    const isPaddy = commodity.toLowerCase().startsWith("paddy");

    const cropMatches = !selectedCrop ||
      (selectedCrop === "Paddy"
        ? isPaddy
        : commodity === selectedCrop);

    const varietyMatches =
      !selectedVariety ||
      selectedVariety === "__unknown__" ||
      variety === selectedVariety;

    return cropMatches && varietyMatches;
  });

  return [...filtered].sort((a, b) => {
    switch (sort) {
      case "highestModal":
        return getPrice(b, "modal_price", "Modal_Price", "modalPrice") -
          getPrice(a, "modal_price", "Modal_Price", "modalPrice");

      case "lowestModal":
        return getPrice(a, "modal_price", "Modal_Price", "modalPrice") -
          getPrice(b, "modal_price", "Modal_Price", "modalPrice");

      case "highestMax":
        return getPrice(b, "max_price", "Max_Price", "maxPrice") -
          getPrice(a, "max_price", "Max_Price", "maxPrice");

      case "lowestMin":
        return getPrice(a, "min_price", "Min_Price", "minPrice") -
          getPrice(b, "min_price", "Min_Price", "minPrice");

      default:
        return 0;
    }
  });
}, [records, selectedCrop, selectedVariety, sort]);


  const uniqueCrops = new Set(
    records.map((r) =>
      getValue(r, "commodity", "Commodity")
    ).filter(Boolean)
  );

  const uniqueMarkets = new Set(
    records.map((r) =>
      getValue(r, "market", "Market")
    ).filter(Boolean)
  );

  const modalPrices = records
    .map((r) =>
      getPrice(r, "modal_price", "Modal_Price", "modalPrice")
    )
    .filter((price) => price > 0);

  const averagePrice = modalPrices.length
    ? modalPrices.reduce((a, b) => a + b, 0) / modalPrices.length
    : 0;

  return (
    <div className="w-full space-y-6">

      {/* Header */}
      <div className="mx-auto max-w-7xl space-y-6">
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-emerald-900 to-green-700 p-6 text-white shadow-sm sm:p-8">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-200">
              {t.subtitle}
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {t.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-emerald-50">
              {t.description}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLanguage(language === "en" ? "te" : "en")}
            className="rounded-xl border border-white/30 bg-white px-4 py-2.5 text-sm font-bold text-emerald-900 shadow-sm transition hover:bg-emerald-50"
          >
            {language === "en" ? "తెలుగు" : "English"}
          </button>
        </section>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <PriceCard
            title={t.total}
            value={records.length}
            icon="📊"
          />

          <PriceCard
            title={t.crops}
            value={uniqueCrops.size}
            icon="🌾"
          />

          <PriceCard
            title={t.markets}
            value={uniqueMarkets.size}
            icon="🏪"
          />

          <PriceCard
            title={t.average}
            value={`₹${averagePrice.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`}
            icon="₹"
          />
        </div>

        {/* Filters */}
        <section className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm sm:p-6">

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

            {/* District */}
            <div>
              <label className="block font-semibold mb-2">
                {t.district}
              </label>

              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white p-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
              >
                {districts.map((item) => (
                  <option key={item.en} value={item.en}>
                    {language === "te" ? item.te : item.en}
                  </option>
                ))}
              </select>
            </div>

            {/* Search */}
            {/* Crop Search */}
<div>
  <label className="block font-semibold mb-2">
    {language === "en" ? "Crop" : "పంట"}
  </label>

  <select
    value={selectedCrop}
    onChange={(e) => {
      setSelectedCrop(e.target.value);
      setSelectedVariety("");
    }}
    className="w-full rounded-xl border border-slate-200 bg-white p-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
  >
    <option value="">
      {language === "en" ? "All Crops" : "అన్ని పంటలు"}
    </option>

    {cropOptions.map((crop) => (
      <option key={crop} value={crop}>
        {crop}
      </option>
    ))}
  </select>
</div>

{/* Variety Search */}
<div>
  <label className="block font-semibold mb-2">
    {language === "en" ? "Variety" : "రకం"}
  </label>

  <select
    value={selectedVariety}
    onChange={(e) => setSelectedVariety(e.target.value)}
    disabled={!selectedCrop}
    className="w-full border rounded-lg p-3 disabled:bg-gray-100"
  >
    <option value="">
      {language === "en" ? "All Varieties" : "అన్ని రకాలు"}
    </option>
    
    {selectedCrop === "Paddy" && (
  <option value="__unknown__">
    {language === "en"
      ? "I don't know my variety"
      : "నా వరి రకం తెలియదు"}
  </option>
)}

    {varietyOptions.map((variety) => (
      <option key={variety} value={variety}>
        {variety}
      </option>
      
    ))}
  </select>
</div>

            {/* Sorting */}
            <div>
              <label className="block font-semibold mb-2">
                {t.sort}
              </label>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white p-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
              >
                <option value="highestModal">{t.highestModal}</option>
                <option value="lowestModal">{t.lowestModal}</option>
                <option value="highestMax">{t.highestMax}</option>
                <option value="lowestMin">{t.lowestMin}</option>
              </select>
            </div>

          </div>

          <button
            onClick={loadPrices}
            disabled={loading}
            className="mt-4 w-full rounded-xl bg-emerald-700 p-3.5 font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-50"
          >
            {loading ? t.loading : t.refresh}
          </button>

        </section>

        {/* Error */}
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}
        <MarketComparison
  records={records}
  selectedCrop={selectedCrop}
  selectedVariety={selectedVariety}
  language={language}
/>

        {/* Market Table */}
        <section className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm sm:p-6">

          <div className="flex flex-wrap justify-between gap-3 mb-5">
            <h3 className="text-xl font-bold">
              {t.marketPrices}
            </h3>

            <p className="text-sm text-gray-500">
              {t.average}: ₹
              {averagePrice.toLocaleString("en-IN", {
                maximumFractionDigits: 2,
              })}
            </p>
          </div>

          {loading ? (
            <p className="text-center p-8">
              {t.loading}
            </p>
          ) : filteredRecords.length > 0 ? (
            <MarketTable
            records={filteredRecords}
            language={language}
            />
          ) : (
            <p className="text-center text-gray-500 p-8">
              {t.noData}
            </p>
          )}

        </section>
        {selectedCrop === "Paddy" &&
 selectedVariety === "__unknown__" && (
  <PaddyReferencePrices
    records={records}
    language={language}
    district={district}
  />
)}
        <PaddyVarietyInfo language={language} />
        <p className="text-xs text-gray-500 mt-5">
          {t.source}
        </p>

      </div>
    </div>
  );
}
