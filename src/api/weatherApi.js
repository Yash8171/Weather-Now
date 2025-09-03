const NOMINATIM_BASE = "https://nominatim.openstreetmap.org/search";
const OPEN_METEO_BASE = "https://api.open-meteo.com/v1/forecast";

/**
 * Get city suggestions by name
 */
export async function fetchCitySuggestions(query, limit = 5) {
  if (!query) return [];

  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=${limit}`
  );
  const data = await res.json();

  return data.map((place) => {
    const parts = place.display_name.split(",").map(p => p.trim());
    const cityName = parts[0];
    const country = parts[parts.length - 1] || "";
    const state = parts.length > 2 ? parts[parts.length - 2] : "";
    
    return {
      name: cityName,
      state,
      country,
      fullName: [cityName, state, country].filter(Boolean).join(", "),
      lat: place.lat,
      lon: place.lon,
    };
  });
}


/**
 * Fetch weather by city name
 */
export async function fetchWeatherByCity(city) {
  const geoResults = await fetchCitySuggestions(city, 1);
  if (!geoResults.length) throw new Error("City not found. Try a different name.");

  const { lat, lon, name, state, country } = geoResults[0];
  if (!lat || !lon) throw new Error("Coordinates not found for this city.");

  const data = await fetchWeatherByCoordinates(lat, lon);
  return { ...data, cityName: name, state, country };
}

/**
 * Fetch weather by coordinates
 */
export async function fetchWeatherByCoordinates(lat, lon) {
  try {
    const url = `${OPEN_METEO_BASE}?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,precipitation_probability,windspeed_10m&timezone=auto`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Weather data not available");
    const data = await res.json();

    if (!data.current_weather) throw new Error("No current weather data available");

    return data;
  } catch (err) {
    console.error("Open-Meteo error:", err);
    throw new Error("Weather data not available");
  }
}
