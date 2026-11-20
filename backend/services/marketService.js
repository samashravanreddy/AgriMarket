const axios = require("axios");

const DEFAULT_RESOURCE_ID = "9ef84268-d588-465a-a308-a864a43d0070";

const getMarketPrices = async ({ district, commodity, offset = 0 }) => {
  const apiKey = process.env.DATA_GOV_API_KEY;
  const resourceId = process.env.DATA_GOV_RESOURCE_ID || DEFAULT_RESOURCE_ID;

  if (!apiKey || apiKey === "replace_with_your_data_gov_api_key") {
    throw new Error("Government API key is not configured on the backend host");
  }

  const baseUrl = `https://api.data.gov.in/resource/${resourceId}`;
  const params = {
    "api-key": apiKey,
    format: "json",
    limit: 100,
    offset: Math.max(0, Number(offset) || 0),
    "filters[state.keyword]": "Telangana"
  };

  if (district) params["filters[district]"] = district;
  if (commodity) params["filters[commodity]"] = commodity;

  const response = await axios.get(baseUrl, { params, timeout: 20000 });
  return response.data;
};

module.exports = { getMarketPrices };
