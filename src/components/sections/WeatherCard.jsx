import { useFavoritesStore } from "../../store/favoritesStore";
import { getWeatherInfo } from "../shared/WeatherInfo";

const Metric = ({ icon, label, value, unit }) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5">
      <div className="flex items-center gap-2 text-slate-300">
        <span className="text-lg">{icon}</span>

        <span className="text-xs font-medium tracking-wide text-slate-300/80">
          {label}
        </span>
      </div>

      <p className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">
        {value}

        <span className="ml-1 text-sm font-medium text-slate-300">{unit}</span>
      </p>
    </div>
  );
};

const WeatherCard = ({ weather }) => {
  const favorites = useFavoritesStore((state) => state.favorites);

  const addFavorite = useFavoritesStore((state) => state.addFavorite);

  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);

  const isFavorite = favorites.some(
    (city) =>
      city.latitude === weather.latitude &&
      city.longitude === weather.longitude,
  );

  const info = getWeatherInfo(weather.weatherCode);

  const toggleFavorite = () => {
    const city = {
      name: weather.name,
      country: weather.country,
      latitude: weather.latitude,
      longitude: weather.longitude,
    };

    if (isFavorite) {
      removeFavorite(city);
    } else {
      addFavorite(city);
    }
  };

  return (
    <article className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-[#101e33] p-5 shadow-[0_24px_80px_-35px_rgba(2,132,199,0.35)] sm:p-8 lg:p-9">
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-24 -top-28 -z-10 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 left-1/4 -z-10 h-80 w-80 rounded-full bg-blue-600/15 blur-3xl" />

      {/* City information */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300/80">
            Current weather
          </p>

          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {weather.name}
          </h2>

          <p className="mt-1 text-sm text-slate-400">{weather.country}</p>
        </div>

        <button
          type="button"
          onClick={toggleFavorite}
          aria-label={
            isFavorite ? "Remove city from favorites" : "Add city to favorites"
          }
          title={isFavorite ? "Remove from favorites" : "Add to favorites"}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.07] text-xl text-amber-300 transition hover:scale-105 hover:bg-white/10"
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>

      {/* Main temperature */}
      <div className="my-8 flex flex-col items-center justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:gap-3">
        <div className="flex items-center gap-5">
          <span
            className="text-7xl drop-shadow-lg sm:text-8xl"
            role="img"
            aria-label={info.label}
          >
            {info.emoji}
          </span>

          <div>
            <p className="text-lg font-semibold text-white sm:text-xl">
              {info.label}
            </p>

            <p className="mt-1 text-sm text-slate-400">Right now</p>
          </div>
        </div>

        <div className="text-center sm:text-right">
          <p className="text-7xl font-light tracking-[-0.07em] text-white sm:text-8xl">
            {Math.round(weather.temperature)}

            <span className="ml-1 align-top text-4xl font-normal text-sky-300">
              °
            </span>
          </p>

          <p className="mt-1 text-sm font-medium text-slate-400">Celsius</p>
        </div>
      </div>

      {/* Weather details */}
      <div>
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
          Weather details
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Metric
            icon="💧"
            label="Humidity"
            value={weather.humidity}
            unit="%"
          />

          <Metric
            icon="💨"
            label="Wind speed"
            value={weather.windSpeed}
            unit="km/h"
          />
        </div>
      </div>
    </article>
  );
};

export default WeatherCard;
