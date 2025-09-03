export default function WeatherCard({ weather }) {
  if (!weather) return null;

  return (
    <div className="bg-white/20 p-6 rounded-2xl shadow-lg text-center max-w-md w-full backdrop-blur-md mb-6">
      <h2 className="text-2xl font-bold">
        {weather.cityName}, {weather.state}, {weather.country}
      </h2>
      <p className="text-5xl font-extrabold mt-2">{Math.round(weather.temperature)}°C</p>
      <p className="capitalize mt-2">Wind: {weather.windspeed} m/s</p>
      <p className="mt-2">Feels Like: {Math.round(weather.temperature)}°C</p>
      <p className="mt-1">🌡️ Humidity: {weather.humidity ?? "-"}%</p>
      <p className="mt-4 font-semibold">
        {weather.temperature > 25 ? "Perfect day for outdoor activity! 🏞️" : "Check clothing, may be cold! 🧥"}
      </p>
    </div>
  );
}
