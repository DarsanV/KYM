import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useExpense } from "../contexts/ExpenseContext";

const CATEGORIES = ["Food", "Transport", "Housing", "Entertainment", "Shopping", "Health", "Education", "Salary", "Freelance", "Other"];

export default function AddTransaction() {
  const { addTransaction } = useExpense();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    amount: "",
    type: "expense",
    category: "Food",
    date: new Date().toISOString().slice(0, 10),
    description: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = parseFloat(form.amount);
    if (!amount || amount <= 0) {
      alert("Enter a valid amount");
      return;
    }
    addTransaction({ ...form, amount });
    alert("Transaction added!");
    navigate("/transactions");
  };

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const inputStyle = {
    backgroundColor: "hsl(var(--background))",
    borderColor: "hsl(var(--border))",
  };

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <h2 className="text-2xl font-bold">Add Transaction</h2>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border p-6 shadow-sm"
        style={{ backgroundColor: "hsl(var(--card))" }}
      >
        <div className="flex rounded-lg border p-1" style={{ borderColor: "hsl(var(--border))" }}>
          {["expense", "income"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => update("type", t)}
              className="flex-1 rounded-md py-2 text-sm font-medium capitalize transition-colors"
              style={{
                backgroundColor: form.type === t
                  ? t === "income" ? "hsl(var(--income))" : "hsl(var(--expense))"
                  : "transparent",
                color: form.type === t ? "hsl(var(--primary-fg))" : "hsl(var(--muted-fg))",
              }}
            >
              {t}
            </button>
          ))}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium" style={{ color: "hsl(var(--muted-fg))" }}>Amount ($)</label>
          <input type="number" step="0.01" value={form.amount} onChange={(e) => update("amount", e.target.value)}
            className="w-full rounded-lg border px-3 py-2 text-lg font-semibold outline-none focus:ring-2"
            style={{ ...inputStyle, "--tw-ring-color": "hsl(var(--ring))" }} placeholder="0.00" required />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium" style={{ color: "hsl(var(--muted-fg))" }}>Category</label>
          <select value={form.category} onChange={(e) => update("category", e.target.value)}
            className="w-full rounded-lg border px-3 py-2 outline-none" style={inputStyle}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium" style={{ color: "hsl(var(--muted-fg))" }}>Date</label>
          <input type="date" value={form.date} onChange={(e) => update("date", e.target.value)}
            className="w-full rounded-lg border px-3 py-2 outline-none" style={inputStyle} />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium" style={{ color: "hsl(var(--muted-fg))" }}>Description</label>
          <input type="text" value={form.description} onChange={(e) => update("description", e.target.value)}
            className="w-full rounded-lg border px-3 py-2 outline-none" style={inputStyle} placeholder="e.g. Grocery shopping" />
        </div>

        <button type="submit" className="w-full rounded-lg py-3 font-semibold transition-colors hover:opacity-90"
          style={{ backgroundColor: "hsl(var(--primary))", color: "hsl(var(--primary-fg))" }}>
          Add Transaction
        </button>
      </form>
    </div>
  );
}
