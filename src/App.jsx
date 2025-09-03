import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastList from "./components/ForecastList";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";
import debounce from "./utils/debounce";
import { fetchCitySuggestions, fetchWeatherByCity } from "./api/weatherApi";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState({ hourly: [], time: [] });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  // --- Debounced fetch suggestions ---
  const getCities = useCallback(
    debounce(async (query) => {
      try {
        const data = await fetchCitySuggestions(query);
        setSuggestions(data);
      } catch (err) {
        console.error(err);
        setSuggestions([]);
      }
    }, 400),
    []
  );

  useEffect(() => {
    if (city.length >= 2) getCities(city);
  }, [city, getCities]);

  // --- Fetch weather ---
  const fetchWeatherData = async (cityObj) => {
    if (!cityObj) return;
    const cityName = cityObj.name || cityObj;
    try {
      setLoading(true);
      setError("");
      setWeather(null);
      setForecast({ hourly: [], time: [] });

      const data = await fetchWeatherByCity(cityName);

      setWeather({
        ...data.current_weather,
        cityName: cityObj.name,
        state: cityObj.state,
        country: cityObj.country,
      });

      setForecast({
        hourly: data.hourly,
        time: data.hourly.time,
      });

      setSuggestions([]);
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast({ hourly: [], time: [] });
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  };

  // --- Background image ---
  const getBackgroundImage = () => {
    if (!weather) return "/backgrounds/default.jpg";
    const temp = weather.temperature;
    if (temp > 25) return "/backgrounds/clear.jpg";
    if (temp <= 25 && temp > 10) return "/backgrounds/cloudy.jpg";
    if (temp <= 10) return "/backgrounds/snow.jpg";
    return "/backgrounds/default.jpg";
  };

  const backgroundImage = getBackgroundImage();

  return (
  <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-black/50 text-white px-4 py-6">
    <AnimatePresence mode="wait">
      <motion.div
        key={backgroundImage}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
        initial={{ opacity: 0, filter: "blur(12px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, filter: "blur(12px)" }}
        transition={{ duration: 1 }}
      />
    </AnimatePresence>

    {/* Content wrapper */}
    <div className="relative z-10 flex flex-col items-center gap-6 w-full max-w-md">
      <h1 className="text-4xl font-bold text-center">🌤️ Weather Now</h1>

      <SearchBar
        city={city}
        setCity={setCity}
        suggestions={suggestions}
        setSuggestions={setSuggestions}
        fetchWeather={fetchWeatherData}
      />

      {loading && <LoadingSpinner />}
      {error && !loading && <ErrorMessage message={error} />}
      {weather && !loading && <WeatherCard weather={weather} />}
      {forecast?.hourly && !loading && <ForecastList forecast={forecast} />}
    </div>
  </div>
);

}
