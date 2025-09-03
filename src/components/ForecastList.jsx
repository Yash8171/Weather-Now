export default function ForecastList({ forecast }) {
  if (!forecast?.hourly || !forecast?.time) return null;

  const { hourly, time } = forecast;

  const now = new Date();
  const next24h = time
    .map((t, i) => ({ time: t, index: i }))
    .filter(({ time }) => new Date(time) >= now)
    .slice(0, 24);

  return (
    <div className="mt-6 w-screen px-4 py-4 overflow-x-auto scroll-smooth">
      <div className="flex gap-4 w-max">
        {next24h.map(({ time: t, index: i }) => (
          <div
            key={i}
            className="bg-white/20 rounded-3xl shadow-lg p-4 text-center flex-shrink-0 backdrop-blur-md hover:bg-white/25 transition w-24 sm:w-28 md:w-32 lg:w-36"
          >
            <h3 className="font-semibold text-sm mb-1">{new Date(t).getHours()}:00</h3>

            <div className="text-2xl mb-2">
              {hourly.temperature_2m[i] >= 30
                ? "☀️"
                : hourly.temperature_2m[i] >= 20
                ? "🌤️"
                : hourly.temperature_2m[i] >= 10
                ? "⛅"
                : "❄️"}
            </div>

            <p className="text-lg font-bold mb-1">{Math.round(hourly.temperature_2m[i])}°C</p>
            <p className="text-xs mb-1">💧 {hourly.precipitation_probability[i] ?? 0}%</p>
            <p className="text-xs">🌬️ {hourly.windspeed_10m[i] ?? 0} m/s</p>
          </div>
        ))}
      </div>
    </div>
  );
}
