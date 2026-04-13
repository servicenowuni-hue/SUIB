import React, { useState, useEffect } from 'react';
import { display, value } from '../utils/fields.js';
import { translateDietaryLabel } from '../i18n/translations.js';

export default function SearchFilters({ 
  searchTerm, 
  onSearchChange, 
  selectedCategory, 
  onCategoryChange,
  selectedLabels, 
  onLabelsChange,
  service,
  t,
  language = 'en'
}) {
  const [dietaryLabels, setDietaryLabels] = useState([]);

  const categories = [
    { value: '', label: `🔍 ${t('allCategories')}` },
    { value: 'appetizer', label: `🥗 ${t('categories.appetizer')}` },
    { value: 'drinks', label: `🥤 ${t('categories.drinks')}` },
    { value: 'cheese', label: `🧀 ${t('categories.cheese')}` },
    { value: 'bread', label: `🥖 ${t('categories.bread')}` },
    { value: 'savory_pies', label: `🥧 ${t('categories.savory_pies')}` },
    { value: 'salad', label: `🥬 ${t('categories.salad')}` },
    { value: 'dessert', label: `🍰 ${t('categories.dessert')}` },
    { value: 'other', label: `🍽️ ${t('categories.other')}` }
  ];

  useEffect(() => {
    loadDietaryLabels();
  }, []);

  const loadDietaryLabels = async () => {
    try {
      const labels = await service.getDietaryLabels();
      setDietaryLabels(labels);
    } catch (error) {
      console.error('Failed to load dietary labels:', error);
    }
  };

  const handleLabelToggle = (labelId) => {
    const newLabels = selectedLabels.includes(labelId)
      ? selectedLabels.filter(id => id !== labelId)
      : [...selectedLabels, labelId];
    onLabelsChange(newLabels);
  };

  return (
    <div className="search-filters">
      <div className="search-bar">
        <div className="search-input-container">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      <div className="filter-row">
        <div className="category-filter">
          <label htmlFor="category-select">
            <span className="filter-icon">📂</span>
            {t('category')}:
          </label>
          <select
            id="category-select"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="labels-filter">
          <span>
            <span className="filter-icon">🏷️</span>
            {t('dietaryLabels')}:
          </span>
          <div className="label-buttons">
            {dietaryLabels.length > 0 ? (
              dietaryLabels.map(label => {
                const labelId = value(label.sys_id);
                const labelName = display(label.name);
                const translatedLabelName = translateDietaryLabel(labelName, language);
                
                return (
                  <button
                    key={labelId}
                    type="button"
                    className={`label-button ${selectedLabels.includes(labelId) ? 'active' : ''}`}
                    onClick={() => handleLabelToggle(labelId)}
                  >
                    {translatedLabelName}
                  </button>
                );
              })
            ) : (
              <span className="no-labels">{t('loadingLabels')}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}