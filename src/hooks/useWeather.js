import { useCallback, useRef, useState } from "react";

const GEO_URL = import.meta.env.VITE_GEO_URL;
const WEATHER_URL = import.meta.env.VITE_WEATHER_URL;

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const activeRequest = useRef(null);

  const getWeather = useCallback(async (cityName) => {
    const cleanName = cityName.trim();

    if (!cleanName) {
      setError("Please enter a city name.");
      return;
    }

    if (!GEO_URL || !WEATHER_URL) {
      setWeather(null);
      setError("API configuration is missing. Check your .env file.");
      return;
    }

    activeRequest.current?.abort();

    const controller = new AbortController();
    activeRequest.current = controller;

    try {
      setLoading(true);
      setError("");
      setWeather(null);

      // Detect search language automatically
      const language = /[\u0600-\u06FF]/.test(cleanName) ? "ar" : "en";

      // Search using detected language
      const geoResponse = await fetch(
        `${GEO_URL}/search?name=${encodeURIComponent(cleanName)}&count=10&language=${language}&format=json`,
        {
          signal: controller.signal,
        },
      );

      if (!geoResponse.ok) {
        throw new Error("Unable to connect to the location service.");
      }

      const geoData = await geoResponse.json();

      const cities = geoData.results || [];

      const city = cities[0];

      if (!city) {
        throw new Error("City not found. Check the spelling and try again.");
      }

      // Get weather using city coordinates
      const weatherUrl =
        `${WEATHER_URL}/forecast?latitude=${city.latitude}` +
        `&longitude=${city.longitude}` +
        `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;

      const weatherResponse = await fetch(weatherUrl, {
        signal: controller.signal,
      });

      if (!weatherResponse.ok) {
        throw new Error("Unable to retrieve weather data. Please try again.");
      }

      const weatherData = await weatherResponse.json();

      if (!weatherData.current) {
        throw new Error("Weather information is currently unavailable.");
      }

      const current = weatherData.current;

      setWeather({
        name: city.name,
        country: city.country,
        countryCode: city.country_code,
        latitude: city.latitude,
        longitude: city.longitude,
        temperature: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        windSpeed: current.wind_speed_10m,
        weatherCode: current.weather_code,
      });
    } catch (err) {
      if (err.name === "AbortError") return;

      console.error("Weather request failed:", err);

      setWeather(null);

      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      if (activeRequest.current === controller) {
        setLoading(false);
        activeRequest.current = null;
      }
    }
  }, []);

  return {
    weather,
    loading,
    error,
    getWeather,
  };
}
