
const MarketPrice = require("../models/MarketPrice");

function getField(record, ...keys) {
  for (const key of keys) {
    if (record[key] !== undefined && record[key] !== null) {
      return record[key];
    }
  }

  return "";
}

function parseArrivalDate(value) {
  if (!value) return null;

  const text = String(value).trim();

  // Government date format: DD/MM/YYYY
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

  // ISO format: YYYY-MM-DD
  const iso = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (iso) {
    return new Date(
      Date.UTC(
        Number(iso[1]),
        Number(iso[2]) - 1,
        Number(iso[3])
      )
    );
  }

  return null;
}

async function saveMarketRecords(records) {
  const operations = [];

  for (const record of records) {
    const district = getField(record, "district", "District");
    const market = getField(record, "market", "Market");
    const commodity = getField(record, "commodity", "Commodity");
    const variety = getField(record, "variety", "Variety");

    const arrivalDate = parseArrivalDate(
      getField(record, "arrival_date", "Arrival_Date")
    );

    if (!district || !market || !commodity || !arrivalDate) {
      continue;
    }

    const document = {
      state: "Telangana",
      district: String(district).trim(),
      market: String(market).trim(),
      commodity: String(commodity).trim(),
      variety: String(variety || "").trim(),
      arrivalDate,

      minPrice: Number(
        getField(record, "min_price", "Min_Price")
      ),

      maxPrice: Number(
        getField(record, "max_price", "Max_Price")
      ),

      modalPrice: Number(
        getField(record, "modal_price", "Modal_Price")
      ),

      fetchedAt: new Date()
    };

    operations.push({
      updateOne: {
        filter: {
          state: document.state,
          district: document.district,
          market: document.market,
          commodity: document.commodity,
          variety: document.variety,
          arrivalDate: document.arrivalDate
        },

        update: {
          $set: document
        },

        upsert: true
      }
    });
  }

  if (!operations.length) {
    return { saved: 0, message: "No valid records to save" };
  }

  const result = await MarketPrice.bulkWrite(operations, {
    ordered: false
  });

  return {
    saved: result.upsertedCount + result.modifiedCount,
    inserted: result.upsertedCount,
    updated: result.modifiedCount
  };
}

module.exports = { saveMarketRecords };
