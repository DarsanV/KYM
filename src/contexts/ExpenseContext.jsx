import React, { createContext, useContext, useState, useEffect } from "react";

const ExpenseContext = createContext(null);

function loadFromStorage(key, fallback) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

export function ExpenseProvider({ children }) {
  const [transactions, setTransactions] = useState(() =>
    loadFromStorage("expense-transactions", [])
  );
  const [goals, setGoals] = useState(() =>
    loadFromStorage("expense-goals", [])
  );
  const [darkMode, setDarkMode] = useState(() =>
    loadFromStorage("expense-dark-mode", false)
  );

  useEffect(() => {
    localStorage.setItem("expense-transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("expense-goals", JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem("expense-dark-mode", JSON.stringify(darkMode));
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const addTransaction = (t) => {
    setTransactions((prev) => [{ ...t, id: crypto.randomUUID() }, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const addGoal = (g) => {
    setGoals((prev) => [{ ...g, id: crypto.randomUUID() }, ...prev]);
  };

  const deleteGoal = (id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <ExpenseContext.Provider
      value={{
        transactions,
        goals,
        darkMode,
        addTransaction,
        deleteTransaction,
        addGoal,
        deleteGoal,
        toggleDarkMode,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpense() {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error("useExpense must be used within ExpenseProvider");
  return ctx;
}
