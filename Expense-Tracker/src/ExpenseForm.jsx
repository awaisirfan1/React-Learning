import { useState } from "react";

const ExpenseForm = ({ onAddExpense }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const handlesubmit = (e) => {
    e.preventDefault();

    if(!title || !amount) return alert("Please fill all the field")

    const newExpense = {
        id: Date.now(),
        title,
        amount: parseFloat(amount)
    }
    onAddExpense(newExpense);
    setTitle("");
    setAmount("");
  }

  return (
    <div>
      <form onSubmit={handlesubmit} className="expense-form">
        <input
          placeholder="Expense Title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Amount $"
          type="number"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Add Expense</button>
      </form>
    </div>
  );
};

export default ExpenseForm;
