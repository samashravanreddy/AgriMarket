
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 20000,
});

export const getWeather = async (district) => {
  const response = await API.get("/weather", {
    params: { district },
  });

  return response.data.data;
};
