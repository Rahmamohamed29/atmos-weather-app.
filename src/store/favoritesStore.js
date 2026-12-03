import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useFavoritesStore = create(
  persist(
    (set) => ({
      favorites: [],

      addFavorite: (city) =>
        set((state) => {
          const exists = state.favorites.some(
            (item) =>
              item.latitude === city.latitude &&
              item.longitude === city.longitude,
          );

          if (exists) return state;

          return {
            favorites: [...state.favorites, city],
          };
        }),

      removeFavorite: (city) =>
        set((state) => ({
          favorites: state.favorites.filter(
            (item) =>
              item.latitude !== city.latitude ||
              item.longitude !== city.longitude,
          ),
        })),
    }),
    {
      name: "atmos-weather-favorites",
    },
  ),
);
