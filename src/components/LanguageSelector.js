import React, { useContext } from 'react';
import { ThemeContext } from '../App';
import { useLanguage } from '../contexts/LanguageContext';

const LanguageSelector = () => {
  const { isDarkTheme } = useContext(ThemeContext);
  const { currentLanguage, changeLanguage, availableLanguages, t } = useLanguage();

  return (
    <div className="d-flex align-items-center gap-2">
      <label htmlFor="language-select" className="form-label mb-0">
        {t('language.selector')}:
      </label>
      <select
        id="language-select"
        value={currentLanguage}
        onChange={(e) => changeLanguage(e.target.value)}
        className={`form-select form-select-sm ${isDarkTheme ? 'bg-dark text-light' : ''}`}
        style={{ width: 'auto' }}
      >
        {availableLanguages.map(lang => (
          <option key={lang} value={lang}>
            {lang === 'fr' ? 'Français' : 'English'}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;
