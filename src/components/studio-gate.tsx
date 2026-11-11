"use client";

import { useState, type FormEvent } from "react";

export function StudioGate() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    const response = await fetch("/api/studio/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const payload = (await response.json()) as { error?: string };
    setPending(false);
    if (!response.ok) {
      setError(payload.error || "Could not sign in.");
      return;
    }
    window.location.reload();
  }

  return (
    <form onSubmit={submit} className="max-w-md border border-border bg-[#1a120c] p-6">
      <label className="block">
        <span className="text-[11px] uppercase tracking-[0.28em] text-brass">Studio password</span>
        <input
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 h-11 w-full border border-border bg-[#120c08] px-3 text-sm text-parchment outline-none focus:border-brass"
        />
      </label>
      {error ? <p className="mt-3 text-sm text-[#e0a090]">{error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="mt-5 h-11 bg-brass px-5 text-sm font-medium text-[#140e0a] disabled:opacity-60"
      >
        {pending ? "Checking…" : "Enter"}
      </button>
    </form>
  );
}
