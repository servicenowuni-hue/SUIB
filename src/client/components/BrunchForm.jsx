import React, { useState, useEffect } from 'react';
import { display, value } from '../utils/fields.js';
import { translateDietaryLabel } from '../i18n/translations.js';
import './BrunchForm.css';

export default function BrunchForm({ service, onItemAdded, t, language = 'en' }) {
  const [formData, setFormData] = useState({
    item_name: '',
    category: '',
    labels: [],
    description: ''
  });
  const [dietaryLabels, setDietaryLabels] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const categories = [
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setMessage('');
  };

  const handleLabelChange = (labelId) => {
    setFormData(prev => {
      const currentLabels = prev.labels;
      const newLabels = currentLabels.includes(labelId)
        ? currentLabels.filter(id => id !== labelId)
        : [...currentLabels, labelId];
      
      return {
        ...prev,
        labels: newLabels
      };
    });
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.item_name.trim() || !formData.category) {
      setMessage(t('requiredFields'));
      return;
    }

    try {
      setSubmitting(true);
      setMessage('');

      await service.createBrunchItem({
        item_name: formData.item_name.trim(),
        category: formData.category,
        labels: formData.labels.join(','), // Convert array to comma-separated string
        description: formData.description.trim()
      });

      setFormData({
        item_name: '',
        category: '',
        labels: [],
        description: ''
      });
      setMessage(t('itemAddedSuccess'));
      onItemAdded();
    } catch (error) {
      setMessage(`${t('itemAddedError')}: ${error.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="brunch-form">
      <h2>
        <span className="icon">🍽️</span>
        {t('addItemTitle')}
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="item_name">
            <span className="label-icon">🥘</span>
            {t('itemName')} *
          </label>
          <input
            type="text"
            id="item_name"
            name="item_name"
            value={formData.item_name}
            onChange={handleInputChange}
            placeholder={t('itemNamePlaceholder')}
            maxLength={100}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">
            <span className="label-icon">📂</span>
            {t('category')} *
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            required
          >
            <option value="">{t('categoryPlaceholder')}</option>
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>
            <span className="label-icon">🏷️</span>
            {t('dietaryLabels')}
          </label>
          <div className="checkbox-group">
            {dietaryLabels.length > 0 ? (
              dietaryLabels.map(label => {
                const labelId = value(label.sys_id);
                const labelName = display(label.name);
                const translatedLabelName = translateDietaryLabel(labelName, language);
                
                return (
                  <div key={labelId} className="checkbox-item">
                    <input
                      type="checkbox"
                      id={`label_${labelId}`}
                      checked={formData.labels.includes(labelId)}
                      onChange={() => handleLabelChange(labelId)}
                    />
                    <label htmlFor={`label_${labelId}`} className="checkbox-label">
                      {translatedLabelName}
                    </label>
                  </div>
                );
              })
            ) : (
              <p className="no-labels">
                <span className="loading-icon">⏳</span>
                {t('loadingLabels')}
              </p>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">
            <span className="label-icon">📝</span>
            {t('description')}
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder={t('descriptionPlaceholder')}
            maxLength={500}
            rows={3}
          />
        </div>

        <button 
          type="submit" 
          className="submit-button"
          disabled={submitting}
        >
          <span className="button-icon">➕</span>
          {submitting ? t('addingButton') : t('addButton')}
        </button>

        {message && (
          <div className={`form-message ${message.includes('success') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}
      </form>
    </div>
  );
}