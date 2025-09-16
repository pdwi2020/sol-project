"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon } from "@fortawesome/free-solid-svg-icons";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    // To prevent hydration mismatch and layout shift, render a placeholder.
    return <div className="w-12 h-12 p-3" />;
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="theme-toggle p-3 rounded-full text-gray-500 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-white/10 hover:text-gray-800 dark:hover:text-gray-200"
      aria-label="Toggle theme"
    >
      <FontAwesomeIcon icon={theme === "dark" ? faSun : faMoon} className="w-6 h-6" suppressHydrationWarning />
    </button>
  );
}