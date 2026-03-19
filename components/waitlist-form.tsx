"use client";

import { useState } from "react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw new Error("Failed");

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email for LedgerMind updates"
        className="min-w-0 flex-1 rounded-full border border-white/10 bg-slate-900 px-5 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400/40"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200 disabled:opacity-60"
      >
        {status === "loading" ? "Joining..." : "Join Waitlist"}
      </button>

      {status === "success" && (
        <p className="text-sm text-cyan-300 sm:ml-2">You’re on the list.</p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-400 sm:ml-2">Could not submit. Try again.</p>
      )}
    </form>
  );
}