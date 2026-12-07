"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSupabaseClient } from "@/lib/supabase";

function GoogleIcon() {
  return <svg aria-hidden="true" viewBox="0 0 48 48" width="18" height="18">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/>
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.93c-.58 2.96-2.25 5.48-4.73 7.18l7.62 5.91c4.45-4.11 7.16-10.16 7.16-17.56Z"/>
    <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19Z"/>
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.89l-7.62-5.91c-2.12 1.42-4.84 2.26-8.28 2.26-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/>
  </svg>;
}
function GitHubIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/>
  </svg>;
}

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
          <button type="button" className="button light" disabled={busy || !supabase} onClick={() => signInWithProvider("google")}><GoogleIcon />Continue with Google</button>
          <button type="button" className="button light" disabled={busy || !supabase} onClick={() => signInWithProvider("github")}><GitHubIcon />Continue with GitHub</button>
        </div>
        {message && <p role="status" className="notice">{message}</p>}
        {!supabase && <p className="notice">Authentication configuration is missing. Please contact the site administrator.</p>}
        <p className="stock">Already registered? <Link href="/login" style={{ textDecoration: "underline" }}>Sign in</Link></p>
      </form>
    </main>
  );
}
