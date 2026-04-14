import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useExpense } from "../contexts/ExpenseContext";

const navItems = [
  { to: "/", label: "Dashboard", icon: "📊" },
  { to: "/add", label: "Add", icon: "➕" },
  { to: "/transactions", label: "Transactions", icon: "📋" },
  { to: "/goals", label: "Goals", icon: "🎯" },
];

export default function AppLayout({ children }) {
  const { pathname } = useLocation();
  const { darkMode, toggleDarkMode } = useExpense();

  const activeClass = "text-[hsl(var(--primary-fg))]";
  const inactiveClass = "text-[hsl(var(--muted-fg))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-fg))]";

  return (
    <div className="min-h-screen" style={{ backgroundColor: "hsl(var(--background))" }}>
      {/* Top nav */}
      <header
        className="sticky top-0 z-50 border-b backdrop-blur-sm"
        style={{ backgroundColor: "hsl(var(--card) / 0.8)" }}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <h1 className="text-lg font-bold" style={{ color: "hsl(var(--primary))" }}>
            💰 ExpenseTracker
          </h1>
          <div className="flex items-center gap-1">
            <nav className="hidden gap-1 sm:flex">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    pathname === item.to ? activeClass : inactiveClass
                  }`}
                  style={
                    pathname === item.to
                      ? { backgroundColor: "hsl(var(--primary))" }
                      : {}
                  }
                >
                  <span>{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </nav>
            <button
              onClick={toggleDarkMode}
              className="ml-2 rounded-lg p-2 transition-colors"
              style={{ color: "hsl(var(--muted-fg))" }}
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile bottom nav */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 border-t backdrop-blur-sm sm:hidden"
        style={{ backgroundColor: "hsl(var(--card) / 0.9)" }}
      >
        <div className="flex justify-around py-2">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex flex-col items-center gap-0.5 rounded-lg px-3 py-1 text-xs font-medium transition-colors"
              style={{
                color:
                  pathname === item.to
                    ? "hsl(var(--primary))"
                    : "hsl(var(--muted-fg))",
              }}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-4 py-6 pb-24 sm:pb-6">{children}</main>
    </div>
  );
}
