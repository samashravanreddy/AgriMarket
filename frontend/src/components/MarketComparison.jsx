import { getDistrictLabel } from "../data/telanganaDistricts";

import React, { useMemo } from "react";

const MarketComparison = ({
  records = [],
  selectedCrop = "",
  selectedVariety = "",
  language = "en",
}) => {
  const comparisonRecords = useMemo(() => {
    return records
      .filter((record) => {
        const commodity = String(record.commodity || "");
        const variety = String(record.variety || "");

        const isPaddy = selectedCrop === "Paddy";

        const cropMatches =
          !selectedCrop ||
          (isPaddy
            ? commodity.toLowerCase().startsWith("paddy")
            : commodity.toLowerCase() === selectedCrop.toLowerCase());

        const varietyMatches =
          !selectedVariety ||
          selectedVariety === "__unknown__" ||
          variety.toLowerCase() === selectedVariety.toLowerCase();

        return cropMatches && varietyMatches;
      })
      .filter((record) => Number(record.modal_price) > 0)
      .sort(
        (a, b) =>
          Number(b.modal_price) - Number(a.modal_price)
      );
  }, [records, selectedCrop, selectedVariety]);

  const highestPrice = comparisonRecords[0];

  const formatPrice = (price) =>
    `₹${Number(price).toLocaleString("en-IN")}`;

  if (!selectedCrop) {
    return (
      <div className="mt-6 rounded-xl bg-white p-5 shadow">
        Select a crop to compare mandi prices.
      </div>
    );
  }

  return (
    <div className="mt-8 rounded-xl bg-white p-5 shadow">
      <h2 className="mb-4 text-xl font-bold text-gray-800">
        {language === "te"
          ? "మార్కెట్ ధరల పోలిక"
          : "Market Price Comparison"}
      </h2>

      {highestPrice && (
        <div className="mb-5 rounded-lg bg-green-50 p-4">
          <p className="text-sm text-green-700">
            {language === "te"
              ? "అత్యధిక మోడల్ ధర"
              : "Highest modal price in the loaded records"}
          </p>

          <h3 className="text-2xl font-bold text-green-800">
            {formatPrice(highestPrice.modal_price)}
          </h3>

          <p className="text-sm text-gray-700">
            {highestPrice.market}, {getDistrictLabel(highestPrice.district, language)}
          </p>
        </div>
      )}

      {comparisonRecords.length === 0 ? (
        <p className="text-gray-500">
          No market price records found.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3">Market</th>
                <th className="p-3">District</th>
                <th className="p-3">Variety</th>
                <th className="p-3">Min Price</th>
                <th className="p-3">Max Price</th>
                <th className="p-3">Modal Price</th>
                <th className="p-3">Arrival Date</th>
              </tr>
            </thead>

            <tbody>
              {comparisonRecords.map((record, index) => (
                <tr
                  key={`${record.market}-${record.district}-${record.arrival_date}-${index}`}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-3">{record.market}</td>
                  <td className="p-3">{getDistrictLabel(record.district, language)}</td>
                  <td className="p-3">{record.variety || "N/A"}</td>
                  <td className="p-3">
                    {formatPrice(record.min_price)}
                  </td>
                  <td className="p-3">
                    {formatPrice(record.max_price)}
                  </td>
                  <td className="p-3 font-semibold text-green-700">
                    {formatPrice(record.modal_price)}
                  </td>
                  <td className="p-3">{record.arrival_date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-3 text-xs text-gray-500">
        Prices are based on the Government API records currently loaded.
        The highest price shown is not a guarantee of the price a farmer
        will receive.
      </p>
    </div>
  );
};

export default MarketComparison;
