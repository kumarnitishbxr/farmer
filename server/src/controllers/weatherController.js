import axios from "axios";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";

export const getWeatherByCity = asyncHandler(async (req, res) => {
  const { city } = req.query;
  const apiKey = process.env.OPENWEATHER_API_KEY;
  const baseUrl =
    process.env.OPENWEATHER_BASE_URL ||
    "https://api.openweathermap.org/data/2.5/weather";

  if (!apiKey) {
    throw new ApiError(500, "OPENWEATHER_API_KEY is not configured.");
  }

  const { data } = await axios.get(baseUrl, {
    params: {
      q: city,
      appid: apiKey,
      units: "metric",
    },
  });

  res.status(200).json({
    success: true,
    weather: {
      city: data.name,
      temperature: data.main.temp,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      condition: data.weather?.[0]?.description,
    },
  });
});
