import React, { useState, useMemo } from 'react';
import { useCurrency } from '../CurrencyContext';
import './BudgetAlert.css';

const BudgetAlert = ({ transactions, monthlyBudget, updateBudget }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [budgetInput, setBudgetInput] = useState(monthlyBudget);

  const currentMonthExpenses = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return transactions
      .filter(t => {
        if (t.type !== 'expense') return false;
        const transactionDate = new Date(t.date);
        return transactionDate.getMonth() === currentMonth && 
               transactionDate.getFullYear() === currentYear;
      })
      .reduce((total, t) => total + parseFloat(t.amount), 0);
  }, [transactions]);

  const isExceeded = currentMonthExpenses > monthlyBudget;
  const percentageUsed = Math.min((currentMonthExpenses / monthlyBudget) * 100, 100);

  const handleBudgetSubmit = (e) => {
    e.preventDefault();
    if (budgetInput > 0) {
      updateBudget(budgetInput);
      setIsEditing(false);
    }
  };

  const { formatCurrency } = useCurrency();

  return (
    <div className="budget-card glass-card">
      <div className="budget-header">
        <div className="budget-title-wrapper">
          <span className="budget-icon">💰</span>
          <h2 className="budget-title">Monthly Budget</h2>
        </div>
        <button 
          className="edit-btn"
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? 'Cancel' : 'Edit'}
        </button>
      </div>

      {isEditing ? (
        <form onSubmit={handleBudgetSubmit} className="budget-form">
          <div className="budget-input-group">
            <input
              type="number"
              value={budgetInput}
              onChange={(e) => setBudgetInput(parseFloat(e.target.value) || 0)}
              min="0"
              step="1000"
              className="budget-input"
              autoFocus
            />
            <button type="submit" className="save-btn">Save</button>
          </div>
        </form>
      ) : (
        <div className="budget-content">
          <div className="budget-stats">
            <div className="stat-item">
              <div className="stat-label">Budget</div>
              <div className="stat-value">{formatCurrency(monthlyBudget)}</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Spent</div>
              <div className="stat-value expense-value">{formatCurrency(currentMonthExpenses)}</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Remaining</div>
              <div className={`stat-value ${monthlyBudget - currentMonthExpenses >= 0 ? 'income-value' : 'expense-value'}`}>
                {formatCurrency(monthlyBudget - currentMonthExpenses)}
              </div>
            </div>
          </div>

          <div className="budget-progress">
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ 
                  width: `${percentageUsed}%`,
                  background: `linear-gradient(90deg, var(--primary), ${isExceeded ? 'var(--expense)' : 'var(--secondary)'})`
                }}
              />
            </div>
            <div className="progress-stats">
              <span>{percentageUsed.toFixed(1)}% used</span>
              <span>{formatCurrency(currentMonthExpenses)} / {formatCurrency(monthlyBudget)}</span>
            </div>
          </div>

          {isExceeded && (
            <div className="warning-alert">
              <div className="warning-icon">⚠️</div>
              <div className="warning-content">
                <h4>Budget Exceeded!</h4>
                <p>You've exceeded your monthly budget by {formatCurrency(currentMonthExpenses - monthlyBudget)}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BudgetAlert;