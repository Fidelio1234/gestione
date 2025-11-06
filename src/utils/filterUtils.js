export const filterTransactions = (transactions, filterType) => {
  const now = new Date();
  const today = new Date().toLocaleDateString();
  
  switch (filterType) {
    case 'today':
      return transactions.filter(t => t.date === today);
    
    case 'week':
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      return transactions.filter(t => {
        const transactionDate = new Date(t.timestamp);
        return transactionDate >= weekAgo;
      });
    
    case 'month':
      const monthAgo = new Date(now.getFullYear(), now.getMonth(), 1);
      return transactions.filter(t => {
        const transactionDate = new Date(t.timestamp);
        return transactionDate >= monthAgo;
      });
    
    case 'all':
    default:
      return transactions;
  }
};

export const calculateStats = (transactions) => {
  const totalEntrate = transactions
    .filter(t => t.type === 'entrata')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);
  
  const totalSpese = transactions
    .filter(t => t.type === 'spesa')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);
  
  const saldo = totalEntrate - totalSpese;
  
  return {
    totalEntrate,
    totalSpese,
    saldo,
    count: transactions.length
  };
};

export const groupByDate = (transactions) => {
  const groups = {};
  
  transactions.forEach(transaction => {
    const date = transaction.date;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(transaction);
  });
  
  // Ordina le date dalla più recente alla più vecchia
  return Object.entries(groups)
    .sort(([dateA], [dateB]) => new Date(dateB) - new Date(dateA))
    .reduce((acc, [date, trans]) => {
      acc[date] = trans;
      return acc;
    }, {});
};