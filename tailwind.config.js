module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        income: "hsl(var(--income))",
        expense: "hsl(var(--expense))",
        savings: "hsl(var(--savings))",
        warning: "hsl(var(--warning))",
      },
    },
  },
  plugins: [],
};
