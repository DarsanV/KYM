import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-bold" style={{ color: "hsl(var(--primary))" }}>404</h1>
      <p className="mt-2 text-lg" style={{ color: "hsl(var(--muted-fg))" }}>Page not found</p>
      <Link to="/" className="mt-4 rounded-lg px-6 py-2 font-medium"
        style={{ backgroundColor: "hsl(var(--primary))", color: "hsl(var(--primary-fg))" }}>
        Go Home
      </Link>
    </div>
  );
}
