import React from 'react';
import './TransactionList.css';

const TransactionList = ({ transactions, onDeleteTransaction, filterType }) => {
  const formatTime = (timeString) => {
    return timeString.split(':').slice(0, 2).join(':');
  };

  const getTitle = () => {
    const titles = {
      'today': 'Transazioni di Oggi',
      'week': 'Transazioni della Settimana',
      'month': 'Transazioni del Mese',
      'all': 'Tutte le Transazioni'
    };
    return titles[filterType] || 'Transazioni';
  };

  if (transactions.length === 0) {
    return (
      <div className="transactions-card">
        <h2>{getTitle()}</h2>
        <div className="no-transactions">
          <span>📝</span>
          <p>Nessuna transazione</p>
          <small>Prova a cambiare filtro o aggiungi una transazione!</small>
        </div>
      </div>
    );
  }

  return (
    <div className="transactions-card">
      <h2>{getTitle()} ({transactions.length})</h2>
      <div className="transactions-list">
        {transactions.map(transaction => (
          <div key={transaction.id} className={`transaction-item ${transaction.type}`}>
            <div className="transaction-icon">
              {transaction.type === 'entrata' ? '💰' : '💸'}
            </div>
            <div className="transaction-info">
              <span className="description">{transaction.description}</span>
              <div className="transaction-meta">
                <span className="date">{transaction.date}</span>
                <span className="time">{formatTime(transaction.time)}</span>
              </div>
            </div>
            <div className="transaction-amount">
              <span className={`amount ${transaction.type}`}>
                {transaction.type === 'entrata' ? '+' : '-'}€ {transaction.amount.toFixed(2)}
              </span>
              <button 
                onClick={() => onDeleteTransaction(transaction.id)}
                className="btn-delete"
                title="Elimina transazione"
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;