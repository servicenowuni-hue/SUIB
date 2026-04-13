import React from 'react';
import { display, value } from '../utils/fields.js';
import { translateDietaryLabel } from '../i18n/translations.js';

function BrunchItem({ item, onDelete, service, currentUser, userRoles, viewMode, t, language = 'en' }) {
  // Ensure item and required fields exist
  if (!item || !item.sys_id) {
    console.error('Invalid item data:', item);
    return null;
  }

  // Check if user can delete this item - with null safety
  const canDelete = (userRoles && userRoles.includes('x_undul_brunch_app.brunch_coordinator')) || 
                   (currentUser && currentUser.sys_id && value(item.participant_name) === currentUser.sys_id);

  const handleDelete = async () => {
    if (!canDelete) return;
    
    if (window.confirm(t('deleteConfirm'))) {
      try {
        await service.deleteBrunchItem(value(item.sys_id));
        onDelete();
      } catch (error) {
        alert(`${t('deleteError')}: ${error.message}`);
      }
    }
  };

  const categoryLabels = {
    'appetizer': `🥗 ${t('categories.appetizer')}`,
    'drinks': `🥤 ${t('categories.drinks')}`,
    'cheese': `🧀 ${t('categories.cheese')}`, 
    'bread': `🥖 ${t('categories.bread')}`,
    'savory_pies': `🥧 ${t('categories.savory_pies')}`,
    'salad': `🥬 ${t('categories.salad')}`,
    'dessert': `🍰 ${t('categories.dessert')}`,
    'other': `🍽️ ${t('categories.other')}`
  };

  // Helper function to translate dietary labels string
  const translateLabelsString = (labelsString, language) => {
    if (!labelsString) return '';
    return labelsString
      .split(',')
      .map(label => translateDietaryLabel(label.trim(), language))
      .join(', ');
  };

  // Render list view (compact)
  if (viewMode === 'list') {
    return (
      <div className="brunch-item-list">
        <div className="item-row">
          <div className="item-main">
            <span className="item-name-compact">{display(item.item_name)}</span>
            <span className="item-category-compact">
              {categoryLabels[display(item.category)] || display(item.category)}
            </span>
          </div>
          <div className="item-meta">
            <span className="item-participant-compact">
              👤 {display(item.participant_name)}
            </span>
            {display(item.labels) && (
              <span className="item-labels-compact">
                🏷️ {translateLabelsString(display(item.labels), language)}
              </span>
            )}
          </div>
          {canDelete && (
            <button 
              className="delete-button-compact"
              onClick={handleDelete}
              title={t('delete')}
            >
              🗑️
            </button>
          )}
        </div>
        {display(item.description) && (
          <div className="item-description-compact">
            📝 {display(item.description)}
          </div>
        )}
      </div>
    );
  }

  // Default card view
  return (
    <div className="brunch-item">
      <div className="item-header">
        <h3 className="item-name">
          <span className="item-icon">🍽️</span>
          {display(item.item_name)}
        </h3>
        {canDelete && (
          <button 
            className="delete-button"
            onClick={handleDelete}
            title={t('delete')}
          >
            🗑️
          </button>
        )}
      </div>
      
      <div className="item-details">
        <div className="item-category">
          <span className="detail-icon">📂</span>
          <strong>{t('category')}:</strong> {categoryLabels[display(item.category)] || display(item.category)}
        </div>
        
        <div className="item-participant">
          <span className="detail-icon">👤</span>
          <strong>{t('broughtBy')}:</strong> {display(item.participant_name)}
        </div>
        
        {display(item.labels) && (
          <div className="item-labels">
            <span className="detail-icon">🏷️</span>
            <strong>{t('labels')}:</strong> {translateLabelsString(display(item.labels), language)}
          </div>
        )}
        
        {display(item.description) && (
          <div className="item-description">
            <span className="detail-icon">📝</span>
            <strong>{t('description')}:</strong> {display(item.description)}
          </div>
        )}
      </div>
    </div>
  );
}

export default function BrunchItemsList({ items, loading, onItemDeleted, service, currentUser, userRoles, viewMode = 'card', t, language = 'en' }) {
  if (loading) {
    return (
      <div className="brunch-items-list">
        <h2>
          <span className="list-icon">🍽️</span>
          {t('brunchItemsTitle')}
        </h2>
        <div className="loading">
          <span className="loading-icon">⏳</span>
          {t('loadingItems')}
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="brunch-items-list">
        <h2>
          <span className="list-icon">🍽️</span>
          {t('brunchItemsTitle')}
        </h2>
        <div className="no-items">
          <span className="no-items-icon">🍽️</span>
          <p>{t('noItemsFound')}</p>
        </div>
      </div>
    );
  }

  const itemCountText = items.length === 1 ? t('itemCount') : t('itemsCount');

  return (
    <div className="brunch-items-list">
      <h2>
        <span className="list-icon">🍽️</span>
        {t('brunchItemsTitle')} ({items.length} {itemCountText})
      </h2>
      <div className={`items-container ${viewMode === 'list' ? 'items-list' : 'items-grid'}`}>
        {items.map(item => (
          <BrunchItem
            key={value(item.sys_id)}
            item={item}
            onDelete={onItemDeleted}
            service={service}
            currentUser={currentUser}
            userRoles={userRoles}
            viewMode={viewMode}
            t={t}
            language={language}
          />
        ))}
      </div>
    </div>
  );
}