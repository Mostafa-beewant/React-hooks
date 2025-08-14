import React, { createContext, useContext, useState } from 'react';

// Définir les traductions disponibles
export const translations = {
  fr: {
    // Interface utilisateur
    'search.placeholder': 'Rechercher un produit...',
    'search.inProgress': 'Recherche en cours pour :',
    'theme.toggle': 'Basculer le thème',
    'theme.light': 'Mode Clair',
    'theme.dark': 'Mode Sombre',
    'language.selector': 'Sélectionner la langue',
    'loading': 'Chargement...',
    'error': 'Erreur:',
    'price': 'Prix:',
    'previous': 'Précédent',
    'next': 'Suivant',
    'page': 'Page',
    'of': 'sur',
    'reload': 'Recharger',
    'totalProducts': 'produits trouvés',
    
    // Titres
    'app.title': 'Catalogue de Produits',
    'card.title': 'Titre',
    'card.description': 'Description',
    
    // Messages
    'network.error': 'Erreur réseau',
    'no.products': 'Aucun produit trouvé',
  },
  en: {
    // Interface utilisateur
    'search.placeholder': 'Search for a product...',
    'search.inProgress': 'Searching for:',
    'theme.toggle': 'Toggle theme',
    'theme.light': 'Light Mode',
    'theme.dark': 'Dark Mode',
    'language.selector': 'Select language',
    'loading': 'Loading...',
    'error': 'Error:',
    'price': 'Price:',
    'previous': 'Previous',
    'next': 'Next',
    'page': 'Page',
    'of': 'of',
    'reload': 'Reload',
    'totalProducts': 'products found',
    
    // Titres
    'app.title': 'Product Catalog',
    'card.title': 'Title',
    'card.description': 'Description',
    
    // Messages
    'network.error': 'Network error',
    'no.products': 'No products found',
  }
};

// Créer le contexte de langue
export const LanguageContext = createContext();

// Hook personnalisé pour utiliser le contexte de langue
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage doit être utilisé dans un LanguageProvider');
  }
  return context;
};

// Composant provider pour le contexte de langue
export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');

  // Fonction pour traduire une clé
  const t = (key) => {
    return translations[currentLanguage][key] || key;
  };

  // Fonction pour changer la langue
  const changeLanguage = (newLanguage) => {
    if (translations[newLanguage]) {
      setCurrentLanguage(newLanguage);
    }
  };

  const value = {
    currentLanguage,
    changeLanguage,
    t,
    availableLanguages: Object.keys(translations)
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
