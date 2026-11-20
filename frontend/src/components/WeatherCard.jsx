import { getDistrictLabel } from "../data/telanganaDistricts";

import React from "react";
import {
  Thermometer,
  Droplets,
  CloudRain,
  Wind,
  CalendarDays,
} from "lucide-react";

export default function WeatherCard({
  weather,
  language = "en",
  loading,
  error,
  onRetry,
})  {
  if (loading) {
    return (
      <div className="mt-6 rounded-2xl border border-emerald-100 bg-white p-6 text-slate-600 shadow-sm">
        Loading weather information...
      </div>
    );
  }

 if (error) {
  return (
    <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700">
      <p className="font-semibold">
        Unable to load weather information.
      </p>

      <p className="mt-1 text-sm">
        {error}
      </p>

      <button
        onClick={onRetry}
        className="mt-4 rounded-lg bg-green-700 px-4 py-2 text-white hover:bg-green-800"
      >
        Retry
      </button>
    </div>
  );
}

  if (!weather) return null;

  const current = weather.current;
  const forecast = weather.forecast;

  const weatherItems = [
    {
      title: "Temperature",
      value: `${current.temperature_2m}°C`,
      icon: Thermometer,
    },
    {
      title: "Humidity",
      value: `${current.relative_humidity_2m}%`,
      icon: Droplets,
    },
    {
      title: "Rainfall",
      value: `${current.precipitation} mm`,
      icon: CloudRain,
    },
    {
      title: "Wind Speed",
      value: `${current.wind_speed_10m} km/h`,
      icon: Wind,
    },
  ];

  return (
    <div className="mt-8 space-y-5">
      <div>
        <h2 className="text-xl font-bold text-emerald-950">
          Current Weather
        </h2>

        <p className="text-sm text-gray-500">
          Weather information for {getDistrictLabel(weather.location.district, language)}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {weatherItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  {item.title}
                </span>
                <Icon className="text-green-700" size={22} />
              </div>

              <p className="text-2xl font-bold text-gray-800">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
        <h3 className="mb-4 flex items-center gap-2 font-bold text-gray-800">
          <CalendarDays size={20} />
          Three-Day Weather Forecast
        </h3>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {forecast.time.map((date, index) => (
            <div
              key={date}
              className="rounded-xl bg-emerald-50/70 p-4"
            >
              <p className="font-semibold text-gray-700">
                {date}
              </p>

              <p className="mt-2 text-sm">
                Max: {forecast.temperature_2m_max[index]}°C
              </p>

              <p className="text-sm">
                Min: {forecast.temperature_2m_min[index]}°C
              </p>

              <p className="text-sm">
                Rainfall: {forecast.precipitation_sum[index]} mm
              </p>

              <p className="text-sm">
                Rain probability:{" "}
                {forecast.precipitation_probability_max[index]}%
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
