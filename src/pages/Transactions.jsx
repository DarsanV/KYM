import React, { useState, useMemo } from "react";
import { useExpense } from "../contexts/ExpenseContext";

export default function Transactions() {
  const { transactions, deleteTransaction } = useExpense();
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      const matchesSearch =
        t.description.toLowerCase().includes(search.toLowerCase()) ||
        t.category.toLowerCase().includes(search.toLowerCase());
      const matchesType = filterType === "all" || t.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [transactions, search, filterType]);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Transactions</h2>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "hsl(var(--muted-fg))" }}>🔍</span>
          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border py-2 pl-9 pr-3 outline-none focus:ring-2"
            style={{ backgroundColor: "hsl(var(--background))", borderColor: "hsl(var(--border))" }}
          />
        </div>
        <div className="flex rounded-lg border p-1" style={{ borderColor: "hsl(var(--border))" }}>
          {["all", "income", "expense"].map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className="rounded-md px-4 py-1.5 text-sm font-medium capitalize transition-colors"
              style={{
                backgroundColor: filterType === t ? "hsl(var(--primary))" : "transparent",
                color: filterType === t ? "hsl(var(--primary-fg))" : "hsl(var(--muted-fg))",
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div
          className="rounded-xl border py-12 text-center"
          style={{ backgroundColor: "hsl(var(--card))", color: "hsl(var(--muted-fg))" }}
        >
          No transactions found
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between rounded-xl border p-4 shadow-sm transition-colors"
              style={{ backgroundColor: "hsl(var(--card))" }}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{t.description || t.category}</span>
                  <span
                    className="rounded-full px-2 py-0.5 text-xs"
                    style={{ backgroundColor: "hsl(var(--muted))", color: "hsl(var(--muted-fg))" }}
                  >
                    {t.category}
                  </span>
                </div>
                <p className="text-xs" style={{ color: "hsl(var(--muted-fg))" }}>{t.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className="font-semibold"
                  style={{ color: t.type === "income" ? "hsl(var(--income))" : "hsl(var(--expense))" }}
                >
                  {t.type === "income" ? "+" : "-"}${t.amount.toFixed(2)}
                </span>
                <button
                  onClick={() => deleteTransaction(t.id)}
                  className="rounded-lg p-1.5 transition-colors hover:opacity-70"
                  style={{ color: "hsl(var(--destructive))" }}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
