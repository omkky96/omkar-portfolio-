"use client";
import { useEffect, useState } from "react";
export default function ThemeToggle() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const s = localStorage.getItem("theme");
    const d = s ? s === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(d);
    document.documentElement.classList.toggle("dark", d);
  }, []);
  const toggle = () => {
    const d = !dark;
    setDark(d);
    document.documentElement.classList.toggle("dark", d);
    localStorage.setItem("theme", d ? "dark" : "light");
  };
  return (
    <button onClick={toggle} aria-label="Toggle dark or light theme"
      className="rounded-lg border border-white/30 px-3 py-1.5 text-sm text-white hover:bg-white/10">
      {dark ? "☀ Light" : "🌙 Dark"}
    </button>
  );
}
