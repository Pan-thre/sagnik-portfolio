"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return true;
    return (
      localStorage.getItem("theme") === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    );
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="relative w-16 h-8 sm:w-14 sm:h-7 rounded-full p-1 bg-gray-300 dark:bg-gray-700 flex items-center transition-colors duration-500 shadow-inner backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      aria-label="Toggle Dark Mode"
      title={dark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      {/* Knob */}
      <span
        className={`absolute w-6 h-6 sm:w-5 sm:h-5 rounded-full flex items-center justify-center shadow-lg transform transition-transform duration-500
          ${dark ? "translate-x-8 sm:translate-x-7 bg-yellow-400 animate-bounce-slow" : "translate-x-0 bg-white animate-bounce-slow"}`}
      >
        {dark ? "🌙" : "☀️"}
      </span>

      {/* Glow behind knob */}
      <span
        className={`absolute w-6 h-6 sm:w-5 sm:h-5 rounded-full ${
          dark ? "bg-yellow-400/30" : "bg-white/30"
        } blur-xl`}
      ></span>
    </button>
  );
}
