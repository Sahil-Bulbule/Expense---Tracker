import React, { memo, useState } from 'react';
import { useCurrency } from '../CurrencyContext';
import './TransactionList.css';

const TransactionItem = memo(({ transaction, onDelete }) => {
  const { formatCurrency } = useCurrency();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    
    return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Food': '🍔',
      'Travel': '🚗',
      'Shopping': '🛍️',
      'Bills': '📄',
      'Entertainment': '🎬',
      'Healthcare': '🏥',
      'Education': '📚',
    };
    return icons[category] || '✨';
  };

  return (
    <div className="transaction-item">
      <div className="transaction-icon">
        {getCategoryIcon(transaction.category)}
      </div>
      
      <div className="transaction-info">
        <div className="transaction-desc">{transaction.description}</div>
        <div className="transaction-meta">
          <span className="transaction-category">{transaction.category}</span>
          <span className="transaction-date">{formatDate(transaction.date)}</span>
        </div>
      </div>
      
      <div className={`transaction-amount ${transaction.type}`}>
        {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
      </div>
      
      <button
        className="delete-btn"
        onClick={() => onDelete(transaction.id)}
        aria-label="Delete"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
        </svg>
      </button>
    </div>
  );
});

const TransactionList = ({ transactions, onDeleteTransaction }) => {
  const { formatCurrency } = useCurrency();
  const [filter, setFilter] = useState('all');

  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <h3>No transactions yet</h3>
        <p>Click the + button to add your first transaction</p>
      </div>
    );
  }

  return (
    <div className="transaction-list-container">
      <div className="list-header">
        <h3>Recent Transactions</h3>
        <span className="transaction-count">{transactions.length} items</span>
      </div>
      
      <div className="transaction-list">
        {transactions.map((transaction) => (
          <TransactionItem 
            key={transaction.id} 
            transaction={transaction} 
            onDelete={onDeleteTransaction}
          />
        ))}
      </div>
    </div>
  );
};

export default memo(TransactionList);