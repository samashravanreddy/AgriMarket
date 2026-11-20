import { getDistrictLabel } from "../data/telanganaDistricts";


export default function MarketTable({ records, language = "en" }) {
  const labels = {
    en: {
      crop: "Crop",
      variety: "Variety",
      district: "District",
      market: "Market",
      min: "Min Price",
      max: "Max Price",
      modal: "Modal Price",
      date: "Arrival Date",
      noData: "No market records available",
      modalInfo:
        "Modal price is the most frequently reported trading price in the market. It is a reference, not a guaranteed selling price.",
    },
    te: {
      crop: "పంట",
      variety: "రకం",
      district: "జిల్లా",
      market: "మార్కెట్",
      min: "కనిష్ఠ ధర",
      max: "గరిష్ఠ ధర",
      modal: "మోడల్ ధర",
      date: "వచ్చిన తేదీ",
      noData: "మార్కెట్ వివరాలు అందుబాటులో లేవు",
      modalInfo:
        "మోడల్ ధర అనేది మార్కెట్‌లో ఎక్కువగా నమోదైన ట్రేడింగ్ ధర. ఇది సూచన మాత్రమే, హామీ ధర కాదు.",
    },
  };

  const t = labels[language] || labels.en;

  const get = (record, ...keys) => {
    for (const key of keys) {
      if (record[key] !== undefined && record[key] !== null) {
        return record[key];
      }
    }
    return "";
  };

  const money = (value) => {
    if (value === "" || value === null || value === undefined) {
      return "-";
    }

    const number = Number(value);

    return Number.isFinite(number)
      ? `₹${number.toLocaleString("en-IN")}`
      : "-";
  };

  const formatDate = (value) => {
    if (!value) return "-";

    const text = String(value).trim();

    const dmy = text.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (dmy) return `${dmy[1]}/${dmy[2]}/${dmy[3]}`;

    const ymd = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (ymd) return `${ymd[3]}/${ymd[2]}/${ymd[1]}`;

    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? text
      : date.toLocaleDateString("en-IN");
  };

  if (!records?.length) {
    return <p className="text-center text-gray-500 p-8">{t.noData}</p>;
  }

  return (
    <div>
      <div className="overflow-x-auto rounded-xl border border-emerald-100">
        <table className="w-full min-w-[900px] text-left text-sm whitespace-nowrap">
          <thead className="bg-emerald-50 text-emerald-950">
            <tr>
              <th className="p-3">{t.crop}</th>
              <th className="p-3">{t.variety}</th>
              <th className="p-3">{t.district}</th>
              <th className="p-3">{t.market}</th>
              <th className="p-3">{t.min}</th>
              <th className="p-3">{t.max}</th>
              <th className="p-3" title={t.modalInfo}>
                {t.modal} ⓘ
              </th>
              <th className="p-3">{t.date}</th>
            </tr>
          </thead>

          <tbody>
            {records.map((record, index) => {
              const commodity = get(record, "commodity", "Commodity");
              const variety = get(record, "variety", "Variety");

              return (
                <tr
                  key={`${commodity}-${get(record, "market", "Market")}-${index}`}
                  className="border-b border-slate-100 transition hover:bg-emerald-50/60"
                >
                  <td className="p-3 font-semibold text-slate-800">
                    {commodity || "-"}
                  </td>

                  <td className="p-3 text-slate-600">
                    {variety || "-"}
                  </td>

                  <td className="p-3">
                    {getDistrictLabel(get(record, "district", "District"), language)}
                  </td>

                  <td className="p-3">
                    {get(record, "market", "Market")}
                  </td>

                  <td className="p-3">
                    {money(get(record, "min_price", "Min_Price", "minPrice"))}
                  </td>

                  <td className="p-3">
                    {money(get(record, "max_price", "Max_Price", "maxPrice"))}
                  </td>

                  <td
                    className="p-3 font-bold text-emerald-800"
                    title={t.modalInfo}
                  >
                    {money(get(record, "modal_price", "Modal_Price", "modalPrice"))}
                  </td>

                  <td className="p-3">
                    {formatDate(
                      get(record, "arrival_date", "Arrival_Date", "arrivalDate")
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-3 rounded-xl border border-emerald-100 bg-emerald-50 p-3">
        <p className="text-sm text-emerald-950">
          <strong>ⓘ {t.modal}:</strong> {t.modalInfo}
        </p>
      </div>
    </div>
  );
}
