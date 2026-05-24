import React, { useState, useCallback } from 'react';
import './AddTransaction.css';

const AddTransaction = ({ onAddTransaction }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Food',
    customCategory: '',
    date: new Date().toISOString().split('T')[0],
    type: 'expense',
  });
  const [errors, setErrors] = useState({});
  const [showCustomCategory, setShowCustomCategory] = useState(false);
  
  const categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Entertainment', 'Healthcare', 'Education'];

  const validateForm = useCallback(() => {
    const newErrors = {};

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else if (isNaN(formData.amount) || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    if (formData.category === 'custom' && !formData.customCategory.trim()) {
      newErrors.customCategory = 'Please enter a category name';
    }

    return newErrors;
  }, [formData]);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      const finalCategory = formData.category === 'custom' 
        ? formData.customCategory 
        : formData.category;

      onAddTransaction({
        description: formData.description,
        amount: parseFloat(formData.amount),
        category: finalCategory,
        date: formData.date,
        type: formData.type,
      });
      
      // Reset form
      setFormData({
        description: '',
        amount: '',
        category: 'Food',
        customCategory: '',
        date: new Date().toISOString().split('T')[0],
        type: 'expense',
      });
      setShowCustomCategory(false);
      setErrors({});
      setIsModalOpen(false);
    } else {
      setErrors(newErrors);
    }
  }, [formData, onAddTransaction, validateForm]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    
    if (name === 'category' && value === 'custom') {
      setShowCustomCategory(true);
    } else if (name === 'category' && value !== 'custom') {
      setShowCustomCategory(false);
    }
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  }, [errors]);

  return (
    <>
      <button 
        className="add-transaction-btn"
        onClick={() => setIsModalOpen(true)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12h14"/>
        </svg>
        <span>Add Transaction</span>
      </button>

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Transaction</h2>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>×</button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-form">
              {/* Transaction Type Selection */}
              <div className="type-selection">
                <label>Transaction Type</label>
                <div className="type-buttons">
                  <button
                    type="button"
                    className={`type-btn expense-btn ${formData.type === 'expense' ? 'active' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, type: 'expense' }))}
                  >
                    <span>💸</span>
                    Expense
                  </button>
                  <button
                    type="button"
                    className={`type-btn income-btn ${formData.type === 'income' ? 'active' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, type: 'income' }))}
                  >
                    <span>💰</span>
                    Income
                  </button>
                </div>
              </div>

              {/* Description */}
              <div className="input-group">
                <label>Description</label>
                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder={formData.type === 'income' ? "e.g., Salary, Freelance, Gift" : "e.g., Grocery, Shopping, Bills"}
                  className={errors.description ? 'error' : ''}
                />
                {errors.description && <span className="error">{errors.description}</span>}
              </div>

              <div className="row">
                {/* Amount */}
                <div className="input-group">
                  <label>Amount (₹)</label>
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    placeholder="Enter amount"
                    className={errors.amount ? 'error' : ''}
                  />
                  {errors.amount && <span className="error">{errors.amount}</span>}
                </div>

                {/* Category */}
                <div className="input-group">
                  <label>Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                    <option value="custom">✨ Add Custom Category</option>
                  </select>
                </div>
              </div>

              {/* Custom Category Input */}
              {showCustomCategory && (
                <div className="input-group slide-down">
                  <label>Custom Category Name</label>
                  <input
                    type="text"
                    name="customCategory"
                    value={formData.customCategory}
                    onChange={handleChange}
                    placeholder="e.g., Gym, Netflix, Pet Food"
                    className={errors.customCategory ? 'error' : ''}
                  />
                  {errors.customCategory && <span className="error">{errors.customCategory}</span>}
                </div>
              )}

              {/* Date */}
              <div className="input-group">
                <label>Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className={errors.date ? 'error' : ''}
                />
                {errors.date && <span className="error">{errors.date}</span>}
              </div>

              <button type="submit" className="submit-btn">
                {formData.type === 'income' ? '➕ Add Income' : '➖ Add Expense'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AddTransaction;