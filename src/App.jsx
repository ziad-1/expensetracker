import React, { useEffect, useState } from 'react'
import Toast from './components/Toast'
import Header from './components/Header'
import SummaryCard from './components/SummaryCard'
import AddExpensesForm from './components/AddExpensesForm'
import FilterTab from './components/FilterTab'
import ExpensesList from './components/ExpensesList'

export default function App() {
  const [formData , setFormData] = useState({
    description: "",
    amount: "",
    category: "",
    date: "",
    type: "income",
  });

  const [editingId , setIsEditingId] = useState(null);
  const [expenses , setExpenses] = useState([]);
  const [filter ,setFilter] = useState('all');
  const [toast , setToast] = useState([]);

  useEffect(()=>{
    const savedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
    if(savedExpenses){
      setExpenses(savedExpenses);
    }
  },[])

  useEffect(()=>{
    if(expenses.length > 0){
      localStorage.setItem("expenses" , JSON.stringify(expenses))
    }
  },[expenses])

  // toast notification logic
  const showToast = (message,type="success") =>{
    const id = Date.now();
    const toast = {id , message , type};
    setToast((prev) => [...prev , toast]);
    setTimeout(() => {
      setToast((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToast((prev) => prev.filter((t) => t.id !== id));
  };

  // calculate total income
  const totalIncome = expenses
    .filter((exp) => exp.type === "income")
    .reduce((acc, exp) => acc + Number(exp.amount), 0);

  // calculate total expenses
  const totalExpenses = expenses
    .filter((exp) => exp.type === "expense")
    .reduce((acc, exp) => acc + Number(exp.amount), 0);

  // calculate balance
  const balance = totalIncome - totalExpenses;

  // filter expense
  const filterExpenses = expenses.filter((exp)=>{
    if(filter === "all") return true;
    return exp.type === filter ;
  });

  // handle edit and delete
  const handleEdit = (expense) => {
    setFormData({
    description: expense.description,
    amount: expense.amount.toString(),
    category: expense.category,
    date: expense.date,
    type: expense.type,
    });
    setIsEditingId(expense.id);
    showToast("Entry loaded for editing" , "info")
  };

  const handleDelete = (id) => {
    const expenseToDelete = expenses.find((exp) => exp.id === id);
    setExpenses(expenses.filter((exp) => exp.id !== id));
    showToast(`${expenseToDelete?.type === "income" ? "income" : "expense"} deleted successfully` , "error")
  }

  return (
    <div className='min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 p-4'>
      {/* toast */}
      <Toast toast={toast} removeToast={removeToast}/>
      <div className='max-w-7xl mx-auto'>
        {/* header */}
        <Header/>
        {/* summary cards */}
        <SummaryCard totalIncome={totalIncome} totalExpenses={totalExpenses} balance={balance}/>
        <div className='grid grid-cols-1 xl:grid-cols-5 gap-8'>
          {/* add expenses form */}
          <div className='xl:col-span-2'>
           <AddExpensesForm 
              formData={formData} 
              setFormData={setFormData} 
              editingId={editingId} 
              setIsEditingId={setIsEditingId}
              expenses={expenses}
              setExpenses={setExpenses}
              showToast={showToast}
            />
          </div>
          <div className='xl:col-span-3'>
            <div className='bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10 shadow-2xl overflow-hidden'>
              <FilterTab filter={filter} setFilter={setFilter}/>
              {/* Expenses list */}
              <ExpensesList filterExpenses={filterExpenses} handleEdit={handleEdit} handleDelete={handleDelete}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
