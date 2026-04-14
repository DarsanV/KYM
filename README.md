# Know Your Money

A simple and clean Expense Tracker built with React JS, Tailwind CSS, and Recharts.

## Features

- **Dashboard** — Summary cards (Balance, Income, Expenses, Savings) + Pie chart (categories) + Line chart (spending trend)
- **Add Transaction** — Form with Amount, Type (Income/Expense), Category, Date, Description
- **Transactions** — Full list with search and filter by type
- **Goals** — Set monthly savings goals and spending limits with progress bars and exceeded alerts
- **Dark Mode** — Toggle between light and dark themes
- **localStorage** — All data persists in the browser

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm start (or) npm run dev
   ```

3. **Open in browser:**
   Visit [http://localhost:3000](http://localhost:3000)

4. **Build for production:**
   ```bash
   npm run build
   ```

## Folder Structure

```
expense-tracker/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── AppLayout.jsx
│   ├── contexts/
│   │   └── ExpenseContext.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── AddTransaction.jsx
│   │   ├── Transactions.jsx
│   │   ├── Goals.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

## Tech Stack

- React 18 (functional components + hooks)
- React Router v6
- Tailwind CSS v3
- Recharts
- localStorage for persistence
