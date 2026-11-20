
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 20000,
});

export const getMarketPrices = async (district = "", offset = 0) => {
  const response = await API.get("/markets/prices", {
    params: {
      ...(district ? { district } : {}),
      offset,
    },
  });

  return response.data;
};
