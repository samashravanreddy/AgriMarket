
const axios = require("axios");

async function testAgmarknet() {
  try {
    const response = await axios.get(
      "https://api.agmarknet.gov.in/v1/daily-price-arrival/filters",
      {
        timeout: 30000,
        headers: {
          Accept: "application/json, text/plain, */*",
          Origin: "https://agmarknet.gov.in",
          Referer: "https://agmarknet.gov.in/",
          "User-Agent": "Mozilla/5.0"
        }
      }
    );

    const data = response.data;

    console.log("Connection successful!");
    console.log("HTTP Status:", response.status);
    console.log(
  "FULL API RESPONSE:",
  JSON.stringify(data, null, 2)
);

    const states = data.state_data || [];

    console.log(
      "Telangana:",
      states.filter(item =>
        JSON.stringify(item).toLowerCase().includes("telangana")
      )
    );

    const commodities = data.cmdt_data || [];

    console.log(
      "Paddy/Rice:",
      commodities.filter(item =>
        /paddy|rice/i.test(JSON.stringify(item))
      ).slice(0, 15)
    );

  } catch (error) {
    console.log("Connection failed:", error.code || error.message);
    console.log("HTTP Status:", error.response?.status);
    console.log("Response:", error.response?.data);
  }
}

testAgmarknet();
