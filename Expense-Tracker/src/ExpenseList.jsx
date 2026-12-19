import ExpenseItem from "./ExpenseItem"

const ExpenseList = ({ expenses, onDeleteExpense}) => {
    if(expenses.length === 0){
        return <p className="no-expense">No Expence Yet</p>
    }
  return (
        <div className="expense-list">
            {expenses.map((item) => (
                <ExpenseItem key={item.id} item={item} onDeleteExpense={onDeleteExpense}/>
            ))}
			
		</div>
  )
}

export default ExpenseList