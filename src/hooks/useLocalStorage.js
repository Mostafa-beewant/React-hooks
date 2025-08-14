import { useState } from 'react';

/**
 * Hook personnalisé pour gérer le stockage local
 * @param {string} key - La clé de stockage
 * @param {any} initialValue - La valeur initiale
 * @returns {Array} [storedValue, setValue] - La valeur stockée et la fonction pour la modifier
 */
const useLocalStorage = (key, initialValue) => {
  // État pour stocker la valeur
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Récupérer la valeur depuis le localStorage
      const item = window.localStorage.getItem(key);
      // Parser la valeur stockée ou retourner la valeur initiale
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // En cas d'erreur, retourner la valeur initiale
      console.error(`Erreur lors de la lecture de la clé "${key}" depuis localStorage:`, error);
      return initialValue;
    }
  });

  // Fonction pour mettre à jour la valeur dans le localStorage et l'état
  const setValue = (value) => {
    try {
      // Permettre à la valeur d'être une fonction pour avoir la même API que useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      // Sauvegarder dans l'état
      setStoredValue(valueToStore);
      // Sauvegarder dans le localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      // En cas d'erreur, afficher l'erreur dans la console
      console.error(`Erreur lors de la sauvegarde de la clé "${key}" dans localStorage:`, error);
    }
  };

  return [storedValue, setValue];
};

export default useLocalStorage;
