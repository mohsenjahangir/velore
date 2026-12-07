"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { getSupabaseClient } from "@/lib/supabase";
import { mockOrders } from "@/data/products";

export default function Account() {
  const router = useRouter();
  const supabase = getSupabaseClient();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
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
    router.push("/login");
  }

  if (loading) return <main className="container empty-state"><p>Loading your account…</p></main>;
  if (!user) return <main className="container empty-state"><h2>Your VELORE account.</h2><p>Sign in to view your account.</p><Link href="/login" className="button">Sign in</Link><p><Link href="/register" className="text-link">Create an account</Link></p></main>;

  const name = user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split("@")[0] || "there";
  return (
    <main className="container">
      <div className="page-head"><span className="eyebrow">Your VELORE</span><h1>My account</h1></div>
      <div className="account-layout">
        <nav className="account-nav"><a href="#overview">Overview</a><a href="#orders">Order history</a><a href="#settings">Account settings</a><button className="remove" onClick={signOut}>Sign out</button></nav>
        <div className="account-content" id="overview">
          <h2>Hello, {name}.</h2><p className="stock">You're signed in with {user.email}.</p>
          <h2 id="orders" style={{ marginTop: 45 }}>Recent orders</h2>
          <table className="data-table"><thead><tr><th>Order</th><th>Date</th><th>Status</th><th>Total</th></tr></thead><tbody>{mockOrders.slice(0, 3).map(order => <tr key={order.id}><td>{order.id}</td><td>{order.date}</td><td>{order.status}</td><td>${order.total}</td></tr>)}</tbody></table>
          <h2 id="settings" style={{ marginTop: 45 }}>Account details</h2><p>{name}</p><p>{user.email}</p><button className="button light" onClick={signOut}>Sign out</button>
        </div>
      </div>
    </main>
  );
}
