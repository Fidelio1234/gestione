import React, { useState, useMemo } from 'react';
import Header from './components/Header/Header';
import TransactionForm from './components/TransactionForm/TransactionForm';
import DailyTotal from './components/DailyTotal/DailyTotal';
import TransactionList from './components/TransactionList/TransactionList';
import FilterBar from './components/FilterBar/FilterBar';
import './App.css';

function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem('speseApp');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeFilter, setActiveFilter] = useState('today');
  const [refreshKey, setRefreshKey] = useState(0); // 👈 KEY PER RE-RENDER

  const saveToStorage = (newTransactions) => {
    localStorage.setItem('speseApp', JSON.stringify(newTransactions));
  };

  const addTransaction = (transaction) => {
    const newTransaction = {
      id: Date.now(),
      ...transaction,
      amount: Number(transaction.amount)
    };
    
    const newTransactions = [newTransaction, ...transactions];
    setTransactions(newTransactions);
    saveToStorage(newTransactions);
    setRefreshKey(prev => prev + 1); // 👈 FORZA RE-RENDER
  };

  const deleteTransaction = (id) => {
    const newTransactions = transactions.filter(t => t.id !== id);
    setTransactions(newTransactions);
    saveToStorage(newTransactions);
    setRefreshKey(prev => prev + 1); // 👈 FORZA RE-RENDER
  };

  // 👇 USE MEMO PER OTTIMIZZARE I CALCOLI
  const filteredTransactions = useMemo(() => {
    const today = new Date().toLocaleDateString();
    const now = new Date();

    console.log('🔄 Filtrando con:', activeFilter);

    switch (activeFilter) {
      case 'today':
        return transactions.filter(t => t.date === today);

      case 'week':
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return transactions.filter(t => {
          try {
            const [day, month, year] = t.date.split('/');
            const transactionDate = new Date(year, month - 1, day);
            return transactionDate >= weekAgo;
          } catch {
            return false;
          }
        });

      case 'month':
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        return transactions.filter(t => {
          try {
            const [day, month, year] = t.date.split('/');
            const transactionDate = new Date(year, month - 1, day);
            return transactionDate >= monthStart;
          } catch {
            return false;
          }
        });

      case 'all':
        return transactions;

      default:
        return transactions.filter(t => t.date === today);
    }
  }, [transactions, activeFilter]);

  // 👇 CALCOLO TOTALE CON USE MEMO
  const total = useMemo(() => {
    const calculatedTotal = filteredTransactions.reduce((sum, t) => {
      return t.type === 'entrata' ? sum + t.amount : sum - t.amount;
    }, 0);
    
    console.log('🧮 Totale calcolato:', calculatedTotal, 'per', filteredTransactions.length, 'transazioni');
    return calculatedTotal;
  }, [filteredTransactions]);

  // 👇 STATISTICHE CON USE MEMO
  const stats = useMemo(() => {
    const calculatedStats = {
      entrate: filteredTransactions.filter(t => t.type === 'entrata').reduce((sum, t) => sum + t.amount, 0),
      uscite: filteredTransactions.filter(t => t.type === 'spesa').reduce((sum, t) => sum + t.amount, 0),
      count: filteredTransactions.length
    };
    
    console.log('📊 Statistiche:', calculatedStats);
    return calculatedStats;
  }, [filteredTransactions]);

  // 👇 FUNZIONE PER CAMBIARE FILTRO CON RE-RENDER
  const handleFilterChange = (filter) => {
    console.log('🎛️ Cambio filtro a:', filter);
    setActiveFilter(filter);
    setRefreshKey(prev => prev + 1); // 👈 FORZA RE-RENDER AL CAMBIO FILTRO
  };

  return (
    <div className="App">
      <div className="container">
        <Header />
        <TransactionForm onAddTransaction={addTransaction} />
        
        {/* Barra dei filtri */}
        <FilterBar 
          activeFilter={activeFilter}
          onFilterChange={handleFilterChange} // 👈 USA LA FUNZIONE CON RE-RENDER
          stats={stats}
        />
        
        {/* 👇 DAILYTOTAL CON KEY FORZATA */}
        <DailyTotal key={`${refreshKey}-total`} total={total} />
        
        {/* 👇 TRANSACTIONLIST CON KEY FORZATA */}
        <TransactionList 
          key={`${refreshKey}-list`}
          transactions={filteredTransactions}
          onDeleteTransaction={deleteTransaction}
          filterType={activeFilter}
        />
        
        {/* Debug info */}
        <div style={{
          background: '#fff3cd', 
          padding: '10px', 
          marginTop: '20px',
          borderRadius: '5px',
          fontSize: '12px',
          border: '1px solid #ffc107'
        }}>
          <strong>🔍 DEBUG LIVE:</strong><br/>
          Filtro attivo: <strong>{activeFilter}</strong><br/>
          Transazioni totali: {transactions.length}<br/>
          Transazioni filtrate: {filteredTransactions.length}<br/>
          <strong>Totale CALCOLATO: € {total.toFixed(2)}</strong><br/>
          Key re-render: {refreshKey}<br/>
          Entrate: € {stats.entrate.toFixed(2)} | Uscite: € {stats.uscite.toFixed(2)}
        </div>
      </div>
    </div>
  );
}

export default App;