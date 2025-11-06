import React, { useState } from 'react';
import './TransactionForm.css';

const TransactionForm = ({ onAddTransaction }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('spesa');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!description.trim() || !amount) {
      alert('Inserisci descrizione e importo!');
      return;
    }

    // Converti a numero e valida
    const amountNum = Number(amount.replace(',', '.'));
    
    if (isNaN(amountNum) || amountNum <= 0) {
      alert('Importo non valido! Usa . o , per decimali');
      return;
    }

    const newTransaction = {
      description: description.trim(),
      amount: amountNum, // NUMERO
      type: type,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString()
    };

    console.log('📤 Invio transazione NUMERICA:', newTransaction);
    onAddTransaction(newTransaction);
    
    // Reset
    setDescription('');
    setAmount('');
  };

  return (
    <div className="form-card">
      <h2>Aggiungi Transazione</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Descrizione:</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Es. Caffè, Stipendio..."
            required
          />
        </div>
        
        <div className="form-group">
          <label>Importo (€):</label>
          <input
            type="text" // Cambiato a text per gestire , e .
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="2.00 o 2,00"
            required
          />
        </div>
        
        <div className="form-group">
          <label>Tipo:</label>
          <div className="toggle-buttons">
            <button
              type="button"
              className={`toggle-btn ${type === 'spesa' ? 'active spesa' : ''}`}
              onClick={() => setType('spesa')}
            >
              <span className="icon">💸</span>
              <span className="text">Spesa</span>
            </button>
            <button
              type="button"
              className={`toggle-btn ${type === 'entrata' ? 'active entrata' : ''}`}
              onClick={() => setType('entrata')}
            >
              <span className="icon">💰</span>
              <span className="text">Entrata</span>
            </button>
          </div>
        </div>
        
        <button type="submit" className="btn-primary">
          ➕ Aggiungi
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;