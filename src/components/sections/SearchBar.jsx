import { useEffect, useRef, useState } from "react";

const GEO_URL = import.meta.env.VITE_GEO_URL;

const SearchBar = ({ query, setQuery, onSearch, loading }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [searching, setSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchRef = useRef(null);
  const debounceRef = useRef(null);
  const controllerRef = useRef(null);

  useEffect(() => {
    const cleanQuery = query.trim();

    setSuggestions([]);

    if (cleanQuery.length < 2) {
      setShowSuggestions(false);
      setSearching(false);
      return;
    }

    clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      controllerRef.current?.abort();

      const controller = new AbortController();
      controllerRef.current = controller;

      try {
        setSearching(true);

        // Detect language from user input
        const language = /[\u0600-\u06FF]/.test(cleanQuery) ? "ar" : "en";

        const response = await fetch(
          `${GEO_URL}/search?name=${encodeURIComponent(cleanQuery)}&count=8&language=${language}&format=json`,
          {
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = await response.json();

        setSuggestions(data.results || []);
        setShowSuggestions(true);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("City search failed:", error);
          setSuggestions([]);
        }
      } finally {
        if (controllerRef.current === controller) {
          setSearching(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(debounceRef.current);
    };
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!searchRef.current?.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      clearTimeout(debounceRef.current);
      controllerRef.current?.abort();
    };
  }, []);

  const handleSelect = (city) => {
    setQuery(city.name);
    setShowSuggestions(false);
    setSuggestions([]);

    onSearch(city.name);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (suggestions.length > 0) {
      handleSelect(suggestions[0]);
      return;
    }

    onSearch(query);
    setShowSuggestions(false);
  };

  const getFlag = (countryCode) => {
    if (!countryCode) return "🌍";

    return countryCode
      .toUpperCase()
      .replace(/[A-Z]/g, (char) =>
        String.fromCodePoint(char.charCodeAt(0) + 127397),
      );
  };

  return (
    <div ref={searchRef} className="relative w-full">
      <form
        onSubmit={handleSubmit}
        className="flex w-full flex-col gap-2 sm:flex-row"
      >
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Search for a city</span>

          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
              <circle
                cx="10.8"
                cy="10.8"
                r="6.8"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path
                d="m16 16 4.2 4.2"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </span>

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onFocus={() => {
              if (suggestions.length > 0) {
                setShowSuggestions(true);
              }
            }}
            placeholder="Search a city in Arabic or English..."
            autoComplete="off"
            className="h-13 w-full rounded-2xl border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10 dark:border-white/10 dark:bg-[#111d30] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400/60"
          />
        </label>

        <button
          type="submit"
          disabled={!query.trim() || loading}
          className="h-13 rounded-2xl bg-sky-500 px-7 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Loading..." : "Search"}
        </button>
      </form>

      {showSuggestions && query.trim().length >= 2 && (
        <div className="absolute left-0 right-0 top-full z-50 mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-black/10 dark:border-white/10 dark:bg-[#111d30] dark:shadow-black/40">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 dark:border-white/10">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Suggested Locations
            </span>

            {searching && (
              <span className="flex items-center gap-2 text-xs text-sky-500">
                <span className="h-3 w-3 animate-spin rounded-full border-2 border-sky-500 border-t-transparent" />
                Searching...
              </span>
            )}
          </div>

          {suggestions.length > 0 ? (
            <div className="max-h-72 overflow-y-auto p-2">
              {suggestions.map((city) => (
                <button
                  key={`${city.latitude}-${city.longitude}`}
                  type="button"
                  onClick={() => handleSelect(city)}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-slate-100 dark:hover:bg-white/5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-xl">
                    {getFlag(city.country_code)}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-slate-800 dark:text-white">
                      {city.name}
                    </span>

                    <span className="mt-1 block truncate text-xs text-slate-400">
                      {city.admin1 ? `${city.admin1}, ` : ""}
                      {city.country}
                    </span>
                  </span>

                  <span className="text-slate-400">→</span>
                </button>
              ))}
            </div>
          ) : !searching ? (
            <div className="px-4 py-6 text-center text-sm text-slate-400">
              No cities found. Try another name.
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
