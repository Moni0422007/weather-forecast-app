const axios = require("axios");
const cache = require("../cache/cache");

const getWeather = async (city) => {
  const cachedData = cache.get(city);
  if (cachedData) return cachedData;

  try {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: city,
          appid: process.env.OPENWEATHER_API_KEY,
          units: "metric"
        },
        timeout: 5000
      }
    );

    cache.set(city, response.data);
    return response.data;
  } catch (error) {
    console.error("OpenWeather API error:", error.response?.data || error.message);
    throw new Error("Failed to fetch weather data");
  }
};

module.exports = { getWeather };
