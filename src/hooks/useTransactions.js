import { useState, useEffect } from 'react';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState([]);

  // Carica i dati all'inizio
  useEffect(() => {
    console.log('📥 Caricamento dati dal localStorage...');
    try {
      const saved = localStorage.getItem('transactions');
      if (saved) {
        const parsed = JSON.parse(saved);
        console.log('✅ Dati caricati:', parsed);
        setTransactions(parsed);
      } else {
        console.log('ℹ️ Nessun dato salvato trovato');
      }
    } catch (error) {
      console.error('❌ Errore nel caricamento:', error);
    }
  }, []);

  // Salva i dati quando cambiano
  useEffect(() => {
    console.log('💾 Salvataggio dati:', transactions);
    try {
      localStorage.setItem('transactions', JSON.stringify(transactions));
      console.log('✅ Dati salvati correttamente');
    } catch (error) {
      console.error('❌ Errore nel salvataggio:', error);
    }
  }, [transactions]);

  const addTransaction = (newTransaction) => {
    console.log('➕ Aggiungendo transazione:', newTransaction);
    
    // Assicuriamoci che l'amount sia un numero
    const transactionWithId = {
      ...newTransaction,
      id: Date.now() + Math.random(), // ID più unico
      timestamp: new Date().toISOString(),
      amount: parseFloat(newTransaction.amount) // Converti esplicitamente a numero
    };
    
    setTransactions(prev => {
      const newTransactions = [transactionWithId, ...prev];
      console.log('🔄 Nuovo stato transazioni:', newTransactions);
      return newTransactions;
    });
  };

  const deleteTransaction = (id) => {
    console.log('🗑️ Eliminando transazione:', id);
    setTransactions(prev => {
      const newTransactions = prev.filter(t => t.id !== id);
      console.log('🔄 Transazioni dopo eliminazione:', newTransactions);
      return newTransactions;
    });
  };

  return {
    transactions,
    addTransaction,
    deleteTransaction
  };
};