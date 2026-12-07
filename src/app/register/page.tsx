"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSupabaseClient } from "@/lib/supabase";

export default function Register() {
  const router = useRouter();
  const supabase = getSupabaseClient();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setMessage("");
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name }, emailRedirectTo: `${window.location.origin}/account` },
    });
    setBusy(false);
    if (error) setMessage(error.message);
    else if (!data.session) setMessage("Check your email to confirm your account, then sign in.");
    else router.push("/account");
  }

  async function signInWithProvider(provider: "google" | "github") {
    if (!supabase) return;
    setBusy(true);
    setMessage("");
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/account` },
    });
    if (error) {
      setBusy(false);
      setMessage(error.message);
    }
  }

  return (
    <main className="container">
      <form className="auth-card" onSubmit={submit}>
        <span className="eyebrow">Join VELORE</span>
        <h1>Create account</h1>
        <div className="form-field"><label>Full name</label><input value={name} onChange={event => setName(event.target.value)} autoComplete="name" required minLength={2} /></div>
        <div className="form-field"><label>Email</label><input type="email" value={email} onChange={event => setEmail(event.target.value)} autoComplete="email" required /></div>
        <div className="form-field"><label>Password</label><input type="password" value={password} onChange={event => setPassword(event.target.value)} autoComplete="new-password" minLength={8} required /></div>
        <button className="button" disabled={busy || !supabase}>{busy ? "Please wait…" : "Create account"}</button>
        <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
          <button type="button" className="button light" disabled={busy || !supabase} onClick={() => signInWithProvider("google")}>Continue with Google</button>
          <button type="button" className="button light" disabled={busy || !supabase} onClick={() => signInWithProvider("github")}>Continue with GitHub</button>
        </div>
        {message && <p role="status" className="notice">{message}</p>}
        {!supabase && <p className="notice">Authentication configuration is missing. Please contact the site administrator.</p>}
        <p className="stock">Already registered? <Link href="/login" style={{ textDecoration: "underline" }}>Sign in</Link></p>
      </form>
    </main>
  );
}
