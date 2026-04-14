import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ExpenseProvider } from "./contexts/ExpenseContext";
import AppLayout from "./components/AppLayout";
import Dashboard from "./pages/Dashboard";
import AddTransaction from "./pages/AddTransaction";
import Transactions from "./pages/Transactions";
import Goals from "./pages/Goals";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <ExpenseProvider>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<AddTransaction />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </ExpenseProvider>
  );
}
