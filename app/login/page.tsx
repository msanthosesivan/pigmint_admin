"use client";
import { useState } from "react";

export default function Login() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError("");
    const res = await fetch("/api/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    if (res.ok) { window.location.href = "/"; return; }
    setError("That password didn't work. Try again."); setBusy(false);
  }
  return (
    <div className="adm-login">
      <form onSubmit={submit} className="adm-card">
        <h1>pigmint dashboard</h1>
        <label>Password
          <input type="text" style={{ WebkitTextSecurity: "disc" } as React.CSSProperties} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} autoFocus />
        </label>
        {error && <span className="hint" role="alert" style={{ color: "#F0A98C" }}>{error}</span>}
        <button className="pri" type="submit" disabled={busy || !password}>{busy ? "Signing in" : "Sign in"}</button>
      </form>
    </div>
  );
}
