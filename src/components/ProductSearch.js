import React, { useState, useContext } from 'react';
import { ThemeContext } from '../App';
import { useLanguage } from '../contexts/LanguageContext';
import useDebounce from '../hooks/useDebounce';

const ProductSearch = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { isDarkTheme } = useContext(ThemeContext);
  const { t } = useLanguage();
  
  // Utiliser le hook useDebounce pour éviter trop d'appels API
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  
  // Effet pour déclencher la recherche quand le terme debouncé change
  React.useEffect(() => {
    if (onSearch) {
      onSearch(debouncedSearchTerm);
    }
  }, [debouncedSearchTerm, onSearch]);
  
  return (
    <div className="mb-4">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder={t('search.placeholder')}
        className={`form-control ${isDarkTheme ? 'bg-dark text-light' : ''}`}
      />
      {searchTerm && (
        <small className="text-muted">
          {t('search.inProgress')} "{searchTerm}"
        </small>
      )}
    </div>
  );
};

export default ProductSearch;