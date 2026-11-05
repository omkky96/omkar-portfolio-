"use client";
import { useState } from "react";
import { profile } from "@/lib/data";
// Phase 2: validates in the browser, then opens the visitor's email app.
// Phase 3 replaces this with /api/contact + Supabase storage.
export default function ContactForm() {
  const [err, setErr] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const text = String(f.get("message") || "").trim();
    const er: Record<string, string> = {};
    if (name.length < 2) er.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) er.email = "Please enter a valid email.";
    if (text.length < 10) er.message = "Please write at least 10 characters.";
    setErr(er);
    if (Object.keys(er).length) return;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Enquiry from " + name)}&body=${encodeURIComponent(text + "\n\nFrom: " + name + " (" + email + ")")}`;
    setMsg("Opening your email app…");
  }
  const input = "w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 dark:border-slate-600 dark:bg-navy-900 dark:text-white";
  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      {[["name","Name","text"],["email","Email","email"]].map(([id,label,type]) => (
        <div key={id}><label htmlFor={id} className="text-sm font-semibold">{label}</label>
          <input id={id} name={id} type={type} className={input} />
          <p className="min-h-4 text-xs text-red-600">{err[id]}</p></div>
      ))}
      <div><label htmlFor="message" className="text-sm font-semibold">Message</label>
        <textarea id="message" name="message" rows={4} className={input} />
        <p className="min-h-4 text-xs text-red-600">{err.message}</p></div>
      <button className="btn bg-blue-600 text-white hover:bg-blue-700" type="submit">Send Message</button>
      <p className="text-sm text-slate-500" role="status">{msg}</p>
    </form>
  );
}
