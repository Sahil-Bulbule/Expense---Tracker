import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import AddTransaction from './components/AddTransaction';
import TransactionList from './components/TransactionList';
import ExpenseChart from './components/ExpenseChart';
import BudgetAlert from './components/BudgetAlert';
import Login from './Login';
import Profile from './Profile';
import { AuthContext } from './AuthContext';
import './index.css';

const App = () => {
  const { user } = React.useContext(AuthContext);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [transactions, setTransactions] = useState([]);
  const [monthlyBudget, setMonthlyBudget] = useState(10000);
  const [theme, setTheme] = useState('light');

  // Load data from localStorage
  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions');
    const savedBudget = localStorage.getItem('monthlyBudget');
    const savedTheme = localStorage.getItem('theme');

    if (savedTransactions) {
      const parsed = JSON.parse(savedTransactions);
      setTransactions(parsed);
      console.log('Loaded transactions:', parsed);
      calculateBalance(parsed);
    }
    if (savedBudget) {
      setMonthlyBudget(parseFloat(savedBudget));
    }
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  // Calculate and log balance
  const calculateBalance = (txns) => {
    let income = 0;
    let expenses = 0;
    
    txns.forEach(t => {
      const amount = parseFloat(t.amount);
      if (t.type === 'income') {
        income += amount;
      } else if (t.type === 'expense') {
        expenses += amount;
      }
    });
    
    const balance = income - expenses;
    console.log('=== Balance Calculation ===');
    console.log('Total Income:', income);
    console.log('Total Expenses:', expenses);
    console.log('Remaining Balance:', balance);
    console.log('===========================');
    
    return balance;
  };

  // Save to localStorage
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      localStorage.setItem('transactions', JSON.stringify(transactions));
      calculateBalance(transactions);
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('monthlyBudget', monthlyBudget.toString());
  }, [monthlyBudget]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const addTransaction = useCallback((transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    setTransactions(prev => {
      const updated = [newTransaction, ...prev];
      console.log('Added transaction:', newTransaction);
      calculateBalance(updated);
      return updated;
    });
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions(prev => {
      const updated = prev.filter(transaction => transaction.id !== id);
      console.log('Deleted transaction id:', id);
      calculateBalance(updated);
      return updated;
    });
  }, []);

  const updateBudget = useCallback((newBudget) => {
    setMonthlyBudget(newBudget);
  }, []);

  const memoizedTransactions = useMemo(() => transactions, [transactions]);

  if (!user) {
    return <Login />;
  }

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <Navbar theme={theme} setTheme={setTheme} setCurrentPage={setCurrentPage} />
        <main className="main-content">
          {currentPage === 'profile' ? (
            <Profile setCurrentPage={setCurrentPage} />
          ) : (
            <>
              <Dashboard transactions={memoizedTransactions} monthlyBudget={monthlyBudget} />
              <BudgetAlert 
                transactions={memoizedTransactions} 
                monthlyBudget={monthlyBudget} 
                updateBudget={updateBudget}
              />
              <div className="content-grid">
                <div className="left-column">
                  <ExpenseChart transactions={memoizedTransactions} />
                </div>
                <div className="right-column">
                  <TransactionList 
                    transactions={memoizedTransactions} 
                    onDeleteTransaction={deleteTransaction}
                  />
                </div>
              </div>
              <AddTransaction onAddTransaction={addTransaction} />
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;