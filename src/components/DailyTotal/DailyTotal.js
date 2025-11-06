import React from 'react';
import './DailyTotal.css';

const DailyTotal = ({ total }) => {
  console.log('🎯 DailyTotal RENDER - Totale:', total); // 👈 LOG AGGIORNATO
  
  const isPositive = total > 0;
  const isNegative = total < 0;
  
  const getTotalClass = () => {
    if (isPositive) return 'positive';
    if (isNegative) return 'negative';
    return 'zero';
  };

  const getMessage = () => {
    if (isPositive) return '🎉 Sei in positivo!';
    if (isNegative) return '💡 Controlla le tue spese';
    return '📊 Inizia ad aggiungere transazioni';
  };

  return (
    <div className={`total-card ${getTotalClass()}`}>
      <h2>Totale {getTotalClass() === 'positive' ? '✅' : getTotalClass() === 'negative' ? '⚠️' : '📊'}</h2>
      <div className={`total-amount ${getTotalClass()}`}>
        € {total.toFixed(2)}
      </div>
      <p className="total-message">
        {getMessage()}
      </p>
      <div className="total-date">
        {new Date().toLocaleDateString('it-IT', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}
      </div>
    </div>
  );
};

export default DailyTotal;