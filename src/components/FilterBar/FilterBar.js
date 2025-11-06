import React from 'react';
import './FilterBar.css';

const FilterBar = ({ activeFilter, onFilterChange, stats }) => {
  const filters = [
    { key: 'today', label: 'Oggi', emoji: '📅', description: 'Transazioni di oggi' },
    { key: 'week', label: 'Settimana', emoji: '📆', description: 'Ultimi 7 giorni' },
    { key: 'month', label: 'Mese', emoji: '🗓️', description: 'Mese corrente' },
    { key: 'all', label: 'Tutto', emoji: '📊', description: 'Tutte le transazioni' }
  ];

  const getFilterDescription = () => {
    const filter = filters.find(f => f.key === activeFilter);
    return filter ? filter.description : '';
  };

  return (
    <div className="filter-section">
      <div className="filter-bar">
        {filters.map(filter => (
          <button
            key={filter.key}
            className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
            onClick={() => onFilterChange(filter.key)}
          >
            <span className="filter-emoji">{filter.emoji}</span>
            <span className="filter-label">{filter.label}</span>
          </button>
        ))}
      </div>
      
      {/* Statistiche del filtro */}
      <div className="filter-stats">
        <div className="stat-item">
          <span className="stat-label">Transazioni:</span>
          <span className="stat-value">{stats.count}</span>
        </div>
        <div className="stat-item entrate">
          <span className="stat-label">Entrate:</span>
          <span className="stat-value">+€ {stats.entrate.toFixed(2)}</span>
        </div>
        <div className="stat-item spese">
          <span className="stat-label">Uscite:</span>
          <span className="stat-value">-€ {stats.uscite.toFixed(2)}</span>
        </div>
      </div>
      
      <div className="filter-description">
        {getFilterDescription()}
      </div>
    </div>
  );
};

export default FilterBar;