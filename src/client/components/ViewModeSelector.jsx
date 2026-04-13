import React from 'react';

export default function ViewModeSelector({ viewMode, onViewModeChange, t }) {
  return (
    <div className="view-mode-selector">
      <span className="view-mode-label">
        <span className="view-icon">👁️</span>
        {t('viewMode')}:
      </span>
      <div className="view-mode-buttons">
        <button
          type="button"
          className={`view-button ${viewMode === 'card' ? 'active' : ''}`}
          onClick={() => onViewModeChange('card')}
          title={t('cardView')}
        >
          <span className="view-button-icon">📋</span>
          {t('cardView')}
        </button>
        <button
          type="button"
          className={`view-button ${viewMode === 'list' ? 'active' : ''}`}
          onClick={() => onViewModeChange('list')}
          title={t('listView')}
        >
          <span className="view-button-icon">📄</span>
          {t('listView')}
        </button>
      </div>
    </div>
  );
}