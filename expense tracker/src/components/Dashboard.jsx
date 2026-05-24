import React, { useMemo } from 'react';
import { useCurrency } from '../CurrencyContext';
import './Dashboard.css';

const Dashboard = ({ transactions, monthlyBudget }) => {

  // ✅ CLEAN & CORRECT CALCULATION
  const calculateTotals = useMemo(() => {
    let income = 0;
    let expenses = 0;

    transactions.forEach((transaction) => {
      const amount = Number(transaction.amount) || 0;

      if (transaction.type === 'income') {
        income += amount;
      } else if (transaction.type === 'expense') {
        expenses += amount;
      }
    });

    const balance = Number(monthlyBudget || 0) + income - expenses;

    return {
      income,
      expenses,
      balance,
    };
  }, [transactions, monthlyBudget]);

  const { formatCurrency } = useCurrency();

  // ✅ BALANCE MESSAGE
  const getBalanceMessage = (balance) => {
    if (balance > 0) {
      return `You have ${formatCurrency(balance)} remaining`;
    } else if (balance < 0) {
      return `You are short by ${formatCurrency(Math.abs(balance))}`;
    } else {
      return 'Balance is zero';
    }
  };

  // ✅ CARDS DATA
  const cards = [
    {
      title: 'Remaining Balance',
      value: calculateTotals.balance,
      icon: '💰',
      description: getBalanceMessage(calculateTotals.balance),
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      bgColor:
        calculateTotals.balance > 0
          ? '#43e97b20'
          : calculateTotals.balance < 0
          ? '#ff6b6b20'
          : '#fbc2eb20',
      textColor:
        calculateTotals.balance > 0
          ? '#43e97b'
          : calculateTotals.balance < 0
          ? '#ff6b6b'
          : '#fbc2eb',
      borderColor:
        calculateTotals.balance > 0
          ? '#43e97b'
          : calculateTotals.balance < 0
          ? '#ff6b6b'
          : '#fbc2eb',
    },
    {
      title: 'Total Income',
      value: calculateTotals.income,
      icon: '📈',
      description: 'All money you received',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      bgColor: '#43e97b20',
      textColor: '#43e97b',
    },
    {
      title: 'Total Expenses',
      value: calculateTotals.expenses,
      icon: '📉',
      description: 'All money you spent',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      bgColor: '#ff6b6b20',
      textColor: '#ff6b6b',
    },
  ];

  return (
    <div className="dashboard">
      {cards.map((card, index) => (
        <div
          key={card.title}
          className="dashboard-card"
          style={{
            animationDelay: `${index * 0.1}s`,
            borderBottom: `3px solid ${card.borderColor || 'transparent'}`,
          }}
        >
          <div
            className="card-glow"
            style={{ background: card.gradient }}
          ></div>

          <div className="card-content">
            <div className="card-header">
              <div
                className="card-icon-wrapper"
                style={{ background: card.bgColor }}
              >
                <span className="card-icon">{card.icon}</span>
              </div>

              <div>
                <h3 className="card-title">{card.title}</h3>
                <p className="card-description">{card.description}</p>
              </div>
            </div>

            {/* ✅ MAIN AMOUNT */}
            <div
              className="card-amount"
              style={{
                color: card.textColor,
                transition: 'all 0.4s ease', // smooth update
              }}
            >
              {formatCurrency(card.value)}
            </div>

            {/* ✅ EXTRA BALANCE DETAILS */}
            {card.title === 'Remaining Balance' && (
              <div className="balance-details">


                {calculateTotals.balance > 0 ? (
                  <div className="balance-status positive">
                    🎉 You're saving{' '}
                    {formatCurrency(calculateTotals.balance)}!
                  </div>
                ) : calculateTotals.balance < 0 ? (
                  <div className="balance-status negative">
                    ⚠️ You're overspending by{' '}
                    {formatCurrency(Math.abs(calculateTotals.balance))}!
                  </div>
                ) : (
                  <div className="balance-status neutral">
                    📊 Income equals expenses
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;