import React, { useContext } from 'react';
import { ThemeContext } from '../App';
import { useLanguage } from '../contexts/LanguageContext';
import useProductSearch from '../hooks/useProductSearch';

const ProductList = ({ searchTerm = '' }) => {
  const { isDarkTheme } = useContext(ThemeContext);
  const { t } = useLanguage();
  
  const { 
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
    hasNextPage,
    hasPreviousPage
  } = useProductSearch(searchTerm);
  
  if (loading) return (
    <div className="text-center my-4">
      <div className="spinner-border" role="status">
        <span className="visually-hidden">{t('loading')}</span>
      </div>
      <p className="mt-2">{t('loading')}</p>
    </div>
  );
  
  if (error) return (
    <div className="alert alert-danger" role="alert">
      {t('error')} {error}
    </div>
  );
  
  return (
    <div>
      {/* Bouton de rechargement */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <span className="text-muted">
            {totalProducts} {t('totalProducts', 'produits trouvés')}
          </span>
        </div>
        <button 
          onClick={reloadProducts}
          className="btn btn-outline-primary btn-sm"
          disabled={loading}
        >
          {loading ? (
            <span className="spinner-border spinner-border-sm me-2" role="status" />
          ) : (
            <i className="bi bi-arrow-clockwise me-2" />
          )}
          {t('reload')}
        </button>
      </div>

      {/* Liste des produits */}
      {products.length === 0 ? (
        <div className="text-center my-5">
          <p className="text-muted">{t('no.products')}</p>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {products.map(product => (
            <div key={product.id} className="col">
              <div className={`card h-100 ${isDarkTheme ? 'bg-dark text-light' : ''}`}>
                {product.thumbnail && (
                  <img 
                    src={product.thumbnail} 
                    className="card-img-top" 
                    alt={product.title}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                )}
                <div className="card-body">
                  <h5 className="card-title">{product.title}</h5>
                  <p className="card-text">{product.description}</p>
                  <p className="card-text">
                    <strong>{t('price')} </strong>
                    {product.price}€
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Contrôles de pagination */}
      {totalPages > 1 && (
        <nav className="mt-4">
          <ul className="pagination justify-content-center">
            <li className={`page-item ${!hasPreviousPage ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={previousPage}
                disabled={!hasPreviousPage}
              >
                {t('previous')}
              </button>
            </li>
            
            {/* Affichage des numéros de page */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <li key={page} className={`page-item ${page === currentPage ? 'active' : ''}`}>
                <button 
                  className="page-link" 
                  onClick={() => goToPage(page)}
                >
                  {page}
                </button>
              </li>
            ))}
            
            <li className={`page-item ${!hasNextPage ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={nextPage}
                disabled={!hasNextPage}
              >
                {t('next')}
              </button>
            </li>
          </ul>
          
          <div className="text-center mt-2">
            <small className="text-muted">
              {t('page')} {currentPage} {t('of')} {totalPages}
            </small>
          </div>
        </nav>
      )}
    </div>
  );
};

export default ProductList;