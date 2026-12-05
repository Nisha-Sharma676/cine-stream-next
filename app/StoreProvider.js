"use client";

import { useRef, useEffect } from "react";
import { Provider } from "react-redux";
import { makeStore } from "../lib/store";
import { setFavorites } from "../lib/features/favorites/favoritesSlice";

export default function StoreProvider({ children }) {
  const storeRef = useRef(null);

  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  const store = storeRef.current;

  useEffect(() => {
    const savedFavorites = localStorage.getItem("cine-stream-favorites");

    if (savedFavorites) {
      try {
        const parsedFavorites = JSON.parse(savedFavorites);

        if (Array.isArray(parsedFavorites)) {
          store.dispatch(setFavorites(parsedFavorites));
        }
      } catch (error) {
        console.error("Error loading favorites:", error);
      }
    }

    const unsubscribe = store.subscribe(() => {
      const favorites = store.getState().favorites.favorites;

      localStorage.setItem(
        "cine-stream-favorites",
        JSON.stringify(favorites)
      );
    });

    return unsubscribe;
  }, [store]);

  return (
    <Provider store={store}>
      {children}
    </Provider>
  );
}