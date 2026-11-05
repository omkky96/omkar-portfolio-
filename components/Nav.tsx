"use client";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
const links = ["about","skills","services","portfolio","experience","testimonials","contact"];
export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 bg-navy-900/95 text-white backdrop-blur">
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Main">
        <a href="#home" className="font-bold tracking-wide">Omkar Tekale</a>
        <ul className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          {links.map(l => <li key={l}><a className="capitalize hover:text-white" href={`#${l}`}>{l}</a></li>)}
          <li><ThemeToggle /></li>
        </ul>
        <button className="rounded-lg border border-white/30 px-3 py-1.5 text-sm md:hidden"
          aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>Menu</button>
      </nav>
      {open && (
        <ul className="container-x flex flex-col gap-3 pb-4 text-slate-200 md:hidden" onClick={() => setOpen(false)}>
          {links.map(l => <li key={l}><a className="capitalize" href={`#${l}`}>{l}</a></li>)}
          <li><ThemeToggle /></li>
        </ul>
      )}
    </header>
  );
}
