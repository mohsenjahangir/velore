"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { getSupabaseClient } from "@/lib/supabase";
import { mockOrders } from "@/data/products";

/** Avatars come from arbitrary OAuth providers, so next/image remotePatterns cannot be known ahead of time. */
function Avatar({ src, alt }: { src: string; alt: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="velore-profile-avatar" src={src} alt={alt} referrerPolicy="no-referrer" />;
}

export default function Account() {
  const router = useRouter();
  const supabase = getSupabaseClient();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(Boolean(supabase));

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getUser().then(({ data, error }) => {
      if (!error) setUser(data.user);
      setLoading(false);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, [supabase]);

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    setUser(null);
    router.replace("/login");
  }

  if (loading) return <main className="container empty-state"><p>Loading your account…</p></main>;
  if (!user) return <main className="container empty-state"><h2>Your VELORE account.</h2><p>Sign in to view your account.</p><Link href="/login" className="button">Sign in</Link><p><Link href="/register" className="text-link">Create an account</Link></p></main>;

  const metadata = user.user_metadata ?? {};
  const name = metadata.full_name || metadata.name || metadata.user_name || metadata.preferred_username || user.email?.split("@")[0] || "there";
  const avatar = metadata.avatar_url || metadata.picture || metadata.avatar || "";
  const provider = String(user.app_metadata?.provider || "email");
  const providerName = provider === "google" ? "Google" : provider === "github" ? "GitHub" : "Email and password";
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((part: string) => part[0]).join("").toUpperCase() || "V";
  const githubUsername = metadata.user_name || metadata.preferred_username || "";
  const website = metadata.html_url || metadata.website || "";
  const emailVerified = Boolean(user.email_confirmed_at);

  return (
    <main className="container">
      <div className="page-head"><span className="eyebrow">YOUR VELORE</span><h1>My account</h1></div>
      <div className="account-layout">
        <nav className="account-nav"><a href="#overview">Overview</a><a href="#orders">Order history</a><a href="#settings">Account settings</a><button className="remove" onClick={signOut}>Sign out</button></nav>
        <div className="account-content" id="overview">
          <section className="velore-profile-card">
            <div className="velore-profile-identity">
              {avatar ? <Avatar src={avatar} alt={name}/> : <div className="velore-profile-avatar velore-profile-fallback">{initials}</div>}
              <div className="velore-profile-heading"><span className="eyebrow">ACCOUNT PROFILE</span><h2>Hello, {name}.</h2><p>{user.email || "No email provided"}</p></div>
            </div>
            <div className="velore-profile-provider"><span className={`provider-dot provider-${provider}`}></span> Signed in with <strong>{providerName}</strong></div>
            <div className="velore-profile-facts">
              <div><span>Display name</span><strong>{name}</strong></div>
              <div><span>Email address</span><strong>{user.email || "Not provided"}</strong></div>
              <div><span>Email status</span><strong>{emailVerified ? "Verified" : "Not confirmed"}</strong></div>
              <div><span>Sign-in method</span><strong>{providerName}</strong></div>
              {githubUsername && <div><span>GitHub username</span><strong>@{githubUsername}</strong></div>}
              {website && <div><span>Profile website</span><strong><a href={website} target="_blank" rel="noreferrer">{website.replace(/^https?:\/\//, "")}</a></strong></div>}
            </div>
            <p className="velore-profile-note">Your profile details are provided by your sign-in account. Some details may not be available depending on your provider&apos;s privacy settings.</p>
          </section>
          <h2 id="orders" style={{ marginTop: 45 }}>Recent orders <small>(demo data)</small></h2>
          <table className="data-table"><thead><tr><th>Order</th><th>Date</th><th>Status</th><th>Total</th></tr></thead><tbody>{mockOrders.slice(0, 3).map(order => <tr key={order.id}><td>{order.id}</td><td>{order.date}</td><td>{order.status}</td><td>${order.total}</td></tr>)}</tbody></table>
          <h2 id="settings" style={{ marginTop: 45 }}>Account settings</h2>
          <p className="stock">Your account is connected through {providerName}. Your sign-in details are managed securely by Supabase.</p>
          <button className="button light" onClick={signOut}>Sign out</button>
        </div>
      </div>
    </main>
  );
}
