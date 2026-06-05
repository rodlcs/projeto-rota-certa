import React, { createContext, useContext, useMemo, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [favorites, setFavorites] = useState(['2', '5']);
  const [darkMode, setDarkMode] = useState(false);

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const isFavorite = (id) => favorites.includes(id);
  const toggleDarkMode = () => setDarkMode((value) => !value);

  const value = useMemo(
    () => ({
      favorites,
      darkMode,
      toggleFavorite,
      isFavorite,
      toggleDarkMode,
    }),
    [favorites, darkMode]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useAppContext deve ser usado dentro de AppProvider.');
  }

  return context;
}
