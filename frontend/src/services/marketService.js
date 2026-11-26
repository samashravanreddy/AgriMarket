
import axios from "axios";

const API = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api",
  timeout: 30000,
});

export const getMarketPrices = async (
  district = "",
  offset = 0,
  commodity = "Paddy",
  variety = ""
) => {
  const response = await API.get("/markets/prices", {
    params: {
      ...(district ? { district } : {}),
      ...(commodity ? { commodity } : {}),
      ...(variety ? { variety } : {}),
      offset,
    },
  });

  return response.data;
};
