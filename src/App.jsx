import { useEffect, useState } from "react";

import Navbar from "./components/layout/Navbar";

import SearchBar from "./components/sections/SearchBar";
import WeatherCard from "./components/sections/WeatherCard";
import Favorites from "./components/sections/Favorites";

import Loading from "./components/shared/Loading";
import ErrorMessage from "./components/shared/ErrorMessage";

import { useWeather } from "./hooks/useWeather";

const App = () => {
  const [query, setQuery] = useState("");

  const { weather, loading, error, getWeather } = useWeather();

  // Load Cairo weather when the app opens
  useEffect(() => {
    getWeather("Cairo");
  }, [getWeather]);

  // Search city
  const handleSearch = (cityName = query) => {
    getWeather(cityName);
  };

  // Select favorite city
  const handleFavoriteSelect = (cityName) => {
    setQuery(cityName);
    getWeather(cityName);
  };

  return (
    <div className="weather-shell min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#080f1e] dark:text-white">
      <div className="mx-auto min-h-screen w-full max-w-5xl px-5 sm:px-8 lg:px-10">
        <Navbar />

        <main className="pb-12 pt-9 sm:pt-12">
          {/* Hero and Search */}
          <section className="mb-8 flex flex-col justify-between gap-6 md:mb-10 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-sky-600 dark:text-sky-300">
                Your personal weather space
              </p>

              <h1 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                Weather, made clear.
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-6 text-slate-500 dark:text-slate-400">
                A simple view of the weather in the places that matter to you.
              </p>
            </div>

            <div className="w-full lg:max-w-md">
              <SearchBar
                query={query}
                setQuery={setQuery}
                onSearch={handleSearch}
                loading={loading}
              />
            </div>
          </section>

          {/* Main Dashboard */}
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_330px] lg:gap-6">
            {/* Weather */}
            <section aria-live="polite" className="min-w-0">
              {loading && <Loading />}

              {!loading && error && <ErrorMessage message={error} />}

              {!loading && !error && weather && (
                <WeatherCard weather={weather} />
              )}
            </section>

            {/* Sidebar */}
            <aside className="min-w-0">
              <Favorites
                onSelect={handleFavoriteSelect}
                selectedCity={weather}
              />

              <div className="mt-4 rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-white/5 dark:bg-white/5">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Weather data
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Current conditions provided by Open-Meteo.
                </p>

                <a
                  href="https://open-meteo.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex text-xs font-semibold text-sky-600 hover:text-sky-500 dark:text-sky-300"
                >
                  About Open-Meteo ↗
                </a>
              </div>
            </aside>
          </div>
        </main>

        {/* Footer */}
        <footer className="flex flex-col items-center justify-between gap-2 border-t border-slate-200/80 py-6 text-xs text-slate-400 dark:border-white/[0.07] sm:flex-row">
          <p>© 2026 atmos. Weather, made clear.</p>

          <p>Powered by Open-Meteo</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
