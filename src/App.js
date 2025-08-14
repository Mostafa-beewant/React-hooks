import React, { createContext, useState } from 'react';
import ProductList from './components/ProductList';
import ProductSearch from './components/ProductSearch';
import ThemeToggle from './components/ThemeToggle';
import LanguageSelector from './components/LanguageSelector';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';

export const ThemeContext = createContext();

// Composant principal avec les contextes
const AppContent = () => {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');

  // Fonction pour gérer la recherche
  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  return (
    <ThemeContext.Provider value={{ isDarkTheme, setIsDarkTheme }}>
      <div className={`container ${isDarkTheme ? 'bg-dark text-light' : 'bg-light'}`}>
        <header className="my-4">
          <h1 className="text-center">{t('app.title')}</h1>
          <div className="d-flex justify-content-end gap-2">
            <LanguageSelector />
            <ThemeToggle />
          </div>
        </header>
        <main>
          <ProductSearch onSearch={handleSearch} />
          <ProductList searchTerm={searchTerm} />
        </main>
      </div>
    </ThemeContext.Provider>
  );
};

// Composant App principal qui wrap avec le LanguageProvider
const App = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
