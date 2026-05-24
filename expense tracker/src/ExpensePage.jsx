import React, { useState, useEffect, useContext } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import AddTransaction from './components/AddTransaction';
import TransactionList from './components/TransactionList';
import ExpenseChart from './components/ExpenseChart';
import BudgetAlert from './components/BudgetAlert';
import { AuthContext } from './AuthContext';
import { auth, db } from './firebase';
import { signOut } from 'firebase/auth';
import { collection, addDoc, query, onSnapshot, deleteDoc, doc, orderBy } from 'firebase/firestore';
import './index.css';

const ExpensePage = () => {
  const { user } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);
  const [monthlyBudget, setMonthlyBudget] = useState(10000);
  const [theme, setTheme] = useState('light');

  // Load Transactions
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, `users/${user.uid}/transactions`), orderBy('id', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const txs = snapshot.docs.map(doc => ({
        firebaseId: doc.id,
        ...doc.data()
      }));
      setTransactions(txs);
    });

    return () => unsubscribe();
  }, [user]);

  // Handle Theme
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const addTransaction = async (transaction) => {
    if (!user) return;
    try {
      const newTransaction = {
        ...transaction,
        id: Date.now()
      };
      await addDoc(collection(db, `users/${user.uid}/transactions`), newTransaction);
    } catch (error) {
      console.error("Error adding transaction: ", error);
      alert("Error adding. Make sure Firebase is properly set up.");
    }
  };

  const deleteTransaction = async (id) => {
    if (!user) return;
    try {
      // id here is from transaction list, we need the firebaseId to delete
      const txToDelete = transactions.find(t => t.id === id);
      if(txToDelete && txToDelete.firebaseId) {
        await deleteDoc(doc(db, `users/${user.uid}/transactions`, txToDelete.firebaseId));
      }
    } catch (error) {
      console.error("Error deleting transaction: ", error);
    }
  };

  const updateBudget = (newBudget) => {
    setMonthlyBudget(newBudget);
  };

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <Navbar theme={theme} setTheme={setTheme} user={user} onLogout={handleLogout} />
        <main className="main-content">
          <Dashboard transactions={transactions} />
          <BudgetAlert 
            transactions={transactions} 
            monthlyBudget={monthlyBudget} 
            updateBudget={updateBudget}
          />
          <div className="content-grid">
            <div className="left-column">
              <AddTransaction onAddTransaction={addTransaction} />
            </div>
            <div className="right-column">
              <ExpenseChart transactions={transactions} />
            </div>
          </div>
          <TransactionList 
            transactions={transactions} 
            onDeleteTransaction={deleteTransaction}
          />
        </main>
      </div>
    </div>
  );
};

export default ExpensePage;