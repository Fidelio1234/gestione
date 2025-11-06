import React from 'react';
import { groupByDate, calculateStats } from '../../utils/filterUtils';
import './History.css';

const History = ({ transactions, onDeleteTransaction }) => {
  const groupedTransactions = groupByDate(transactions);

  if (Object.keys(groupedTransactions).length === 0) {
    return (
      <div className="history-card">
        <h2>📈 Storico Transazioni</h2>
        <div className="no-data">
          <span>📝</span>
          <p>Nessuna transazione registrata</p>
        </div>
      </div>
    );
  }

  return (
    <div className="history-card">
      <h2>📈 Storico Transazioni</h2>
      <div className="history-list">
        {Object.entries(groupedTransactions).map(([date, dayTransactions]) => {
          const stats = calculateStats(dayTransactions);
          
          return (
            <div key={date} className="day-group">
              <div className="day-header">
                <span className="date">{formatDate(date)}</span>
                <span className={`day-total ${stats.saldo >= 0 ? 'positive' : 'negative'}`}>
                  € {stats.saldo.toFixed(2)}
                </span>
              </div>
              
              <div className="day-stats">
                <span className="stat entrate">+€ {stats.totalEntrate.toFixed(2)}</span>
                <span className="stat spese">-€ {stats.totalSpese.toFixed(2)}</span>
                <span className="stat count">{stats.count} trans.</span>
              </div>
              
              <div className="transactions-day">
                {dayTransactions.map(transaction => (
                  <div key={transaction.id} className={`transaction-item ${transaction.type}`}>
                    <div className="transaction-info">
                      <span className="description">{transaction.description}</span>
                      <span className="time">{transaction.time}</span>
                    </div>
                    <div className="transaction-actions">
                      <span className={`amount ${transaction.type}`}>
                        {transaction.type === 'entrata' ? '+' : '-'}€ {transaction.amount.toFixed(2)}
                      </span>
                      <button 
                        onClick={() => onDeleteTransaction(transaction.id)}
                        className="btn-delete"
                        title="Elimina"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  const today = new Date().toLocaleDateString();
  const yesterday = new Date(Date.now() - 86400000).toLocaleDateString();
  
  if (dateString === today) return 'Oggi';
  if (dateString === yesterday) return 'Ieri';
  
  return date.toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });
};

export default History;