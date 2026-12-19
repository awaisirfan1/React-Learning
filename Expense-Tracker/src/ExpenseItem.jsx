const ExpenseItem = ({ item, onDeleteExpense }) => {
  return (
    <div className="expense-item">
      <span>{item.title} </span>
      <span>${item.amount}</span>
      <button onClick={() => onDeleteExpense(item.id)}>❌</button>
    </div>
  );
};

export default ExpenseItem;
