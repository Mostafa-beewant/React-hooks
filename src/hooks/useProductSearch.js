import { useState, useEffect, useCallback } from 'react';
import useDebounce from './useDebounce';
import useLocalStorage from './useLocalStorage';
import { fetchMockProducts } from '../data/mockProducts';

const useProductSearch = (searchTerm = '') => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // États pour la pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const productsPerPage = 6; // 6 produits par page
  
  // Utiliser le localStorage pour sauvegarder la page courante
  const [savedPage, setSavedPage] = useLocalStorage('currentPage', 1);
  
  // Debouncer le terme de recherche
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  // Fonction pour récupérer les produits (mémorisée avec useCallback)
  const fetchProducts = useCallback(async (page = 1, search = '') => {
    try {
      setLoading(true);
      setError(null);
      
      // Utiliser les données mock au lieu de l'API externe
      const data = await fetchMockProducts(search, page, productsPerPage);
      
      setProducts(data.products);
      setTotalProducts(data.total);
      setTotalPages(data.totalPages);
      setCurrentPage(page);
      setSavedPage(page);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }, [productsPerPage, setSavedPage]);

  // Effet pour charger les produits au montage et quand la recherche change
  useEffect(() => {
    // Réinitialiser à la première page lors d'une nouvelle recherche
    const pageToLoad = debouncedSearchTerm !== searchTerm ? 1 : savedPage;
    fetchProducts(pageToLoad, debouncedSearchTerm);
  }, [debouncedSearchTerm, fetchProducts, savedPage, searchTerm]);

  // Fonction de rechargement
  const reloadProducts = () => {
    fetchProducts(currentPage, debouncedSearchTerm);
  };

  // Fonctions de pagination
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      fetchProducts(page, debouncedSearchTerm);
    }
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };

  const previousPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  return { 
    products,
    loading, 
    error,
    currentPage,
    totalPages,
    totalProducts,
    reloadProducts,
    goToPage,
    nextPage,
    previousPage,
    hasNextPage: currentPage < totalPages,
    hasPreviousPage: currentPage > 1
  };
};

export default useProductSearch;