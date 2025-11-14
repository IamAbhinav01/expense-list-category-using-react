import { useState } from 'react';

export default function App() {
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState('All');

  const filtered =
    filter === 'All' ? expenses : expenses.filter((e) => e.category === filter);

  function openNav() {
    setOpen(true);
  }

  function closeNav() {
    setOpen(false);
  }
  function handleDelete(id) {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  }

  function handleAddExpense(e) {
    e.preventDefault();
    if (!amount || !date || !category) return;

    const newExpense = {
      id: crypto.randomUUID(),
      amount: Number(amount),
      category,
      date,
    };

    setExpenses([...expenses, newExpense]);

    setAmount('');
    setCategory('');
    setDate('');
  }

  return (
    <div>
      {/* SIDENAV */}
      <div
        id="mySidenav"
        className="sidenav"
        style={{ width: open ? '250px' : '0' }}
      >
        <button className="closebtn" onClick={closeNav}>
          &times;
        </button>

        <a
          className={filter === 'All' ? 'active' : ''}
          onClick={() => setFilter('All')}
        >
          All Expenses
        </a>
        <a
          className={filter === 'Food' ? 'active' : ''}
          onClick={() => setFilter('Food')}
        >
          Food
        </a>
        <a
          className={filter === 'Travel' ? 'active' : ''}
          onClick={() => setFilter('Travel')}
        >
          Travel
        </a>
        <a
          className={filter === 'Shopping' ? 'active' : ''}
          onClick={() => setFilter('Shopping')}
        >
          Shopping
        </a>
        <a
          className={filter === 'Rent' ? 'active' : ''}
          onClick={() => setFilter('Rent')}
        >
          Rent
        </a>
      </div>

      <div id="main">
        <h1>EXPENSE TRACKER</h1>
        <button onClick={openNav} className="category-btn">
          Categories
        </button>

        {/* FORM */}
        <form className="expense-form" onSubmit={handleAddExpense}>
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Rent</option>
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button type="submit" className="add-exp-btn">
            Add Expense
          </button>
        </form>

        {/* EXPENSE LIST */}
        <ul className="expense-list">
          {filtered.map((exp) => (
            <li key={exp.id}>
              <span>₹{exp.amount}</span>
              <span>{exp.category}</span>
              <span>{exp.date}</span>
              <button
                className="delete-btn"
                onClick={() => handleDelete(exp.id)}
              >
                🗑️
              </button>
            </li>
          ))}
        </ul>

        {/* SUMMARY */}
        <div className="summary-box">
          Total spent: ₹{filtered.reduce((sum, e) => sum + e.amount, 0)}
        </div>
      </div>
    </div>
  );
}
