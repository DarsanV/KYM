import React, { useMemo } from "react";
import { useExpense } from "../contexts/ExpenseContext";
import {
  PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

const COLORS = [
  "hsl(160,84%,39%)", "hsl(217,91%,60%)", "hsl(280,65%,60%)",
  "hsl(38,92%,50%)", "hsl(340,75%,55%)", "hsl(190,80%,42%)",
];

export default function Dashboard() {
  const { transactions } = useExpense();

  const { totalIncome, totalExpenses, balance, categoryData, trendData } = useMemo(() => {
    const totalIncome = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const totalExpenses = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

    const catMap = {};
    transactions.filter((t) => t.type === "expense").forEach((t) => {
      catMap[t.category] = (catMap[t.category] || 0) + t.amount;
    });
    const categoryData = Object.entries(catMap).map(([name, value]) => ({ name, value }));

    const monthMap = {};
    transactions.forEach((t) => {
      const month = t.date.slice(0, 7);
      if (!monthMap[month]) monthMap[month] = { income: 0, expense: 0 };
      if (t.type === "income") monthMap[month].income += t.amount;
      else monthMap[month].expense += t.amount;
    });
    const trendData = Object.entries(monthMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .map(([month, data]) => ({ month, ...data }));

    return { totalIncome, totalExpenses, balance: totalIncome - totalExpenses, categoryData, trendData };
  }, [transactions]);

  const fmt = (v) => "$" + v.toLocaleString("en-US", { minimumFractionDigits: 2 });

  const cards = [
    { label: "Balance", value: balance, emoji: "💳", color: "var(--primary)" },
    { label: "Income", value: totalIncome, emoji: "📈", color: "var(--income)" },
    { label: "Expenses", value: totalExpenses, emoji: "📉", color: "var(--expense)" },
    { label: "Savings", value: balance, emoji: "🐷", color: "var(--savings)" },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Dashboard</h2>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border p-4 shadow-sm"
            style={{ backgroundColor: "hsl(var(--card))" }}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm" style={{ color: "hsl(var(--muted-fg))" }}>{card.label}</span>
              <span className="text-xl">{card.emoji}</span>
            </div>
            <p className="mt-2 text-xl font-bold" style={{ color: `hsl(${card.color})` }}>
              {fmt(card.value)}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border p-4 shadow-sm" style={{ backgroundColor: "hsl(var(--card))" }}>
          <h3 className="mb-4 font-semibold">Expenses by Category</h3>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `$${v.toFixed(2)}`} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-[250px] items-center justify-center" style={{ color: "hsl(var(--muted-fg))" }}>
              No expense data yet
            </div>
          )}
        </div>

        <div className="rounded-xl border p-4 shadow-sm" style={{ backgroundColor: "hsl(var(--card))" }}>
          <h3 className="mb-4 font-semibold">Spending Trend</h3>
          {trendData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" style={{ fontSize: 12 }} />
                <YAxis style={{ fontSize: 12 }} />
                <Tooltip formatter={(v) => `$${v.toFixed(2)}`} />
                <Legend />
                <Line type="monotone" dataKey="income" stroke="hsl(160,84%,39%)" strokeWidth={2} />
                <Line type="monotone" dataKey="expense" stroke="hsl(0,72%,51%)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-[250px] items-center justify-center" style={{ color: "hsl(var(--muted-fg))" }}>
              No trend data yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
