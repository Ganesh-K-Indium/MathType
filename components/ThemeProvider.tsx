"use client";

import { useEffect, useState } from "react";
import { getThemePreference, setThemePreference } from "@/lib/storage";

interface ThemeProviderProps {
  children: React.ReactNode;
}

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = getThemePreference();
    setTheme(saved);
    document.documentElement.classList.toggle("dark", saved === "dark");
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    setThemePreference(next);
    document.documentElement.classList.toggle("dark", next === "dark");
  }

  return (
    <>
      <button
        onClick={toggleTheme}
        className="fixed top-4 right-4 z-50 text-[13px] font-sans uppercase tracking-widest text-muted hover:text-text-warm transition-colors"
        aria-label="Toggle light/dark mode"
      >
        {theme === "dark" ? "light" : "dark"}
      </button>
      {children}
    </>
  );
}
