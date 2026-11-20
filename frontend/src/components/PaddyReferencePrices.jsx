import { getDistrictLabel } from "../data/telanganaDistricts";

function parseDate(value) {
  if (!value) return null;

  const text = String(value).trim();
  const match = text.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

  if (match) {
    return new Date(
      Date.UTC(
        Number(match[3]),
        Number(match[2]) - 1,
        Number(match[1])
      )
    );
  }

  const date = new Date(text);

  return Number.isNaN(date.getTime()) ? null : date;
}

function getMedian(values) {
  if (!values.length) return null;

  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);

  return sorted.length % 2 === 0
    ? (sorted[middle - 1] + sorted[middle]) / 2
    : sorted[middle];
}

function getReference(records, category) {
  const matching = records.filter((record) => {
    const commodity = String(
      record.commodity || record.Commodity || ""
    ).toLowerCase();

    if (!commodity.startsWith("paddy")) return false;

    if (category === "common") {
      return commodity.includes("common");
    }

    return (
      commodity.includes("fine") ||
      commodity.includes("superfine") ||
      commodity.includes("grade a")
    );
  });

  const datedRecords = matching
    .map((record) => ({
      record,
      date: parseDate(record.arrival_date || record.Arrival_Date),
      price: Number(
        record.modal_price ??
        record.Modal_Price ??
        record.modalPrice
      ),
    }))
    .filter(
      (item) =>
        item.date &&
        Number.isFinite(item.price) &&
        item.price > 0
    );

  if (!datedRecords.length) return null;

  const latestDate = Math.max(
    ...datedRecords.map((item) => item.date.getTime())
  );

  const latestRecords = datedRecords.filter(
    (item) => item.date.getTime() === latestDate
  );

  const median = getMedian(
    latestRecords.map((item) => item.price)
  );

  return {
    price: median,
    count: latestRecords.length,
    date: latestRecords[0].date,
  };
}

function formatDate(date) {
  if (!date) return "-";

  return date.toLocaleDateString("en-IN", {
    timeZone: "UTC",
  });
}

function ReferenceCard({ title, subtitle, result, color }) {
  return (
    <div className={`rounded-xl border p-5 ${color}`}>
      <h4 className="font-bold text-lg">{title}</h4>

      <p className="text-sm mt-1">{subtitle}</p>

      {result ? (
        <>
          <p className="text-3xl font-bold mt-4">
            ₹{result.price.toLocaleString("en-IN", {
              maximumFractionDigits: 2,
            })}
          </p>

          <p className="text-xs mt-2">
            Median modal price
          </p>

          <div className="text-xs mt-3 space-y-1">
            <p>Markets used: {result.count}</p>
            <p>Latest arrival date: {formatDate(result.date)}</p>
            <p>Unit: Per quintal, subject to source verification</p>
          </div>
        </>
      ) : (
        <p className="text-sm mt-4">
          No matching market records available.
        </p>
      )}
    </div>
  );
}

export default function PaddyReferencePrices({
  records,
  language = "en",
  district = "All Districts",
}) {
  const common = getReference(records, "common");
  const fine = getReference(records, "fine");

  const t = language === "te"
    ? {
        title: "వరి సాధారణ సూచన ధరలు",
        subtitle: "ఎంచుకున్న జిల్లాలో అందుబాటులో ఉన్న తాజా మార్కెట్ ధరలు",
        common: "కామన్ (లావు బియ్యం)",
        fine: "ఫైన్ (సన్న బియ్యం)",
        note: "ఇవి తాజా మార్కెట్ నమోదుల ఆధారంగా లెక్కించిన మధ్యస్థ మోడల్ ధరలు. ఇవి హామీ ధరలు కావు.",
      }
    : {
        title: "Paddy Reference Prices",
        subtitle: "Latest available prices for the selected district",
        common: "Common (Bold Rice)",
        fine: "Fine (Thin Rice)",
        note: "These are median modal prices from the latest available market records. They are reference prices, not guaranteed selling prices.",
      };

  return (
    <section className="bg-white rounded-xl shadow-sm p-5 mt-6">
      <h3 className="text-xl font-bold text-green-900">
        {t.title}
      </h3>

      <p className="text-sm text-gray-500 mt-1 mb-4">
        {district === "All Districts"
          ? t.subtitle
          : `${getDistrictLabel(district, language)} — ${t.subtitle}`}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ReferenceCard
          title={t.common}
          subtitle="Paddy(Common)"
          result={common}
          color="bg-green-50 border-green-200 text-green-900"
        />

        <ReferenceCard
          title={t.fine}
          subtitle="Paddy(Fine/Superfine/Grade A)"
          result={fine}
          color="bg-blue-50 border-blue-200 text-blue-900"
        />
      </div>

      <p className="text-xs text-gray-500 mt-4">
        {t.note}
      </p>
    </section>
  );
}
