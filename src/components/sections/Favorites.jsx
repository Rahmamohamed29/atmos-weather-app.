import { useFavoritesStore } from "../../store/favoritesStore";

const Favorites = ({ onSelect, selectedCity }) => {
  const favorites = useFavoritesStore((state) => state.favorites);

  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);

  return (
    <section className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#101a2b] sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-lg">★</span>

            <h2 className="font-semibold text-slate-900 dark:text-white">
              Favorite cities
            </h2>
          </div>

          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Your saved places
          </p>
        </div>

        <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-400/10 dark:text-sky-300">
          {favorites.length}
        </span>
      </div>

      {favorites.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-200 px-4 py-8 text-center dark:border-white/10">
          <span className="text-3xl">📍</span>

          <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-200">
            No saved cities yet
          </p>

          <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
            Search for a city and tap the star to save it here.
          </p>
        </div>
      ) : (
        <ul className="mt-5 space-y-2">
          {favorites.map((city) => {
            const active =
              selectedCity?.latitude === city.latitude &&
              selectedCity?.longitude === city.longitude;

            return (
              <li
                key={`${city.latitude}-${city.longitude}`}
                className={`group flex items-center gap-2 rounded-2xl border p-3 transition ${
                  active
                    ? "border-sky-300 bg-sky-50 dark:border-sky-400/30 dark:bg-sky-400/10"
                    : "border-transparent bg-slate-50 hover:border-slate-200 dark:bg-white/[0.035] dark:hover:border-white/10"
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelect(city.name)}
                  className="min-w-0 flex-1 text-left"
                >
                  <span className="block truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {city.name}
                  </span>

                  <span className="mt-1 block truncate text-xs text-slate-500 dark:text-slate-400">
                    {city.country}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => removeFavorite(city)}
                  aria-label={`Remove ${city.name} from favorites`}
                  title="Remove city"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-400/10"
                >
                  ×
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default Favorites;
