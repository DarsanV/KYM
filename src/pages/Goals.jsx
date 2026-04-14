import React, { useState, useMemo } from "react";
import { useExpense } from "../contexts/ExpenseContext";

export default function Goals() {
  const { goals, addGoal, deleteGoal, transactions } = useExpense();
  const currentMonth = new Date().toISOString().slice(0, 7);
  const [form, setForm] = useState({ type: "savings", amount: "", month: currentMonth });

  const monthlyStats = useMemo(() => {
    const stats = {};
    transactions.forEach((t) => {
      const m = t.date.slice(0, 7);
      if (!stats[m]) stats[m] = { income: 0, expense: 0 };
      if (t.type === "income") stats[m].income += t.amount;
      else stats[m].expense += t.amount;
    });
    return stats;
  }, [transactions]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = parseFloat(form.amount);
    if (!amount || amount <= 0) { alert("Enter a valid amount"); return; }
    addGoal({ ...form, amount });
    setForm((p) => ({ ...p, amount: "" }));
  };

  const inputStyle = { backgroundColor: "hsl(var(--background))", borderColor: "hsl(var(--border))" };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Goals</h2>

      <form onSubmit={handleSubmit}
        className="flex flex-col gap-3 rounded-xl border p-4 shadow-sm sm:flex-row sm:items-end"
        style={{ backgroundColor: "hsl(var(--card))" }}>
        <div className="flex-1">
          <label className="mb-1 block text-sm" style={{ color: "hsl(var(--muted-fg))" }}>Type</label>
          <select value={form.type} onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
            className="w-full rounded-lg border px-3 py-2 outline-none" style={inputStyle}>
            <option value="savings">Savings Goal</option>
            <option value="spending">Spending Limit</option>
          </select>
        </div>
        <div className="flex-1">
          <label className="mb-1 block text-sm" style={{ color: "hsl(var(--muted-fg))" }}>Amount ($)</label>
          <input type="number" step="0.01" value={form.amount}
            onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))}
            className="w-full rounded-lg border px-3 py-2 outline-none" style={inputStyle} placeholder="0.00" required />
        </div>
        <div className="flex-1">
          <label className="mb-1 block text-sm" style={{ color: "hsl(var(--muted-fg))" }}>Month</label>
          <input type="month" value={form.month}
            onChange={(e) => setForm((p) => ({ ...p, month: e.target.value }))}
            className="w-full rounded-lg border px-3 py-2 outline-none" style={inputStyle} />
        </div>
        <button type="submit" className="rounded-lg px-6 py-2 font-medium hover:opacity-90"
          style={{ backgroundColor: "hsl(var(--primary))", color: "hsl(var(--primary-fg))" }}>Add</button>
      </form>

      {goals.length === 0 ? (
        <div className="rounded-xl border py-12 text-center"
          style={{ backgroundColor: "hsl(var(--card))", color: "hsl(var(--muted-fg))" }}>
          No goals set yet
        </div>
      ) : (
        <div className="space-y-3">
          {goals.map((goal) => {
            const stats = monthlyStats[goal.month] || { income: 0, expense: 0 };
            const current = goal.type === "savings" ? stats.income - stats.expense : stats.expense;
            const progress = goal.amount > 0 ? Math.min((current / goal.amount) * 100, 100) : 0;
            const exceeded = goal.type === "spending" && current > goal.amount;
            const achieved = goal.type === "savings" && current >= goal.amount;

            return (
              <div key={goal.id} className="rounded-xl border p-4 shadow-sm"
                style={{
                  backgroundColor: "hsl(var(--card))",
                  borderColor: exceeded ? "hsl(var(--expense))" : "hsl(var(--border))",
                }}>
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <span className="font-medium capitalize">{goal.type} Goal</span>
                    <span className="ml-2 text-sm" style={{ color: "hsl(var(--muted-fg))" }}>{goal.month}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {exceeded && <span className="text-sm font-medium" style={{ color: "hsl(var(--expense))" }}>⚠️ Exceeded!</span>}
                    {achieved && <span className="text-sm font-medium" style={{ color: "hsl(var(--income))" }}>✅ Achieved!</span>}
                    <button onClick={() => deleteGoal(goal.id)} className="rounded-lg p-1.5 hover:opacity-70"
                      style={{ color: "hsl(var(--destructive))" }}>🗑️</button>
                  </div>
                </div>
                <div className="mb-1 flex justify-between text-sm">
                  <span style={{ color: "hsl(var(--muted-fg))" }}>${current.toFixed(2)} / ${goal.amount.toFixed(2)}</span>
                  <span className="font-medium">{progress.toFixed(0)}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full" style={{ backgroundColor: "hsl(var(--muted))" }}>
                  <div className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.min(progress, 100)}%`,
                      backgroundColor: exceeded
                        ? "hsl(var(--expense))"
                        : goal.type === "savings" ? "hsl(var(--savings))" : "hsl(var(--primary))",
                    }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
