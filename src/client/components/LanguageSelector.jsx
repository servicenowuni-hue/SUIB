import React from 'react';
import { getAvailableLanguages } from '../i18n/translations.js';

export default function LanguageSelector({ currentLanguage, onLanguageChange, t }) {
  const languages = getAvailableLanguages();

  return (
    <div className="language-selector">
      <label htmlFor="language-select" className="language-label">
        <span className="language-icon">🌐</span>
        {t('language')}:
      </label>
      <select
        id="language-select"
        value={currentLanguage}
        onChange={(e) => onLanguageChange(e.target.value)}
        className="language-select"
      >
        {languages.map(lang => (
          <option key={lang.code} value={lang.code}>
            {lang.flag} {lang.name}
          </option>
        ))}
      </select>
    </div>
  );
}