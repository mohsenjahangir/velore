"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { Menu, X, ShoppingBag, Heart, UserRound, Search, ChevronDown, ArrowUpRight } from "lucide-react";
import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";
import { useStore } from "@/store/useStore";

let authClient: SupabaseClient | null = null;
function getAuthClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  if (!authClient) authClient = createClient(url, key);
  return authClient;
}

const shopLinks = [
  ["All clothing", "/shop"],
  ["Outerwear", "/shop?category=Outerwear"],
  ["Knitwear", "/shop?category=Knitwear"],
  ["Tops & shirts", "/shop?category=Tops"],
  ["Trousers", "/shop?category=Trousers"],
  ["Accessories", "/shop?category=Accessories"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const supabase = getAuthClient();
  const cart = useStore((state) => state.cart);
  const wishlist = useStore((state) => state.wishlist);
  const count = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, [supabase]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setMessage("");
    const result = mode === "signup"
      ? await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } })
      : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    setMessage(result.error ? result.error.message : mode === "signup" && !result.data.session ? "Check your email to confirm your account." : "You're signed in.");
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    setMessage("Signed out.");
  }

  function closeNavigation() {
    setOpen(false);
    setShopOpen(false);
  }

  return (
    <>
      <header className="header" onKeyDown={(event) => { if (event.key === "Escape") { setShopOpen(false); setSearchOpen(false); setOpen(false); } }}>
        <div className="header-inner">
          <button className="icon-btn mobile-menu" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => { setOpen(!open); setShopOpen(false); }}>
            {open ? <X/> : <Menu/>}
          </button>
          <Link href="/" className="wordmark" onClick={closeNavigation}>VELORE<span>.</span></Link>

          <nav className={"nav " + (open ? "nav-open" : "")} aria-label="Main navigation">
            <button className={"nav-shop-trigger " + (shopOpen ? "is-active" : "")} type="button" aria-expanded={shopOpen} onMouseEnter={() => { if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) setShopOpen(true); }} onClick={() => setShopOpen(!shopOpen)}>
              Shop <ChevronDown size={13}/>
            </button>
            <Link href="/shop?sort=new" onClick={closeNavigation}>New arrivals</Link>
            <Link href="/journal" onClick={closeNavigation}>Journal</Link>
            <Link href="/#story" onClick={closeNavigation}>Our story</Link>
          </nav>

          <div className="header-actions">
            <button className="icon-btn header-search-trigger" aria-label="Search" aria-expanded={searchOpen} onClick={() => { setSearchOpen(!searchOpen); setShopOpen(false); }}><Search/></button>
            <Link aria-label="Wishlist" href="/wishlist" className="icon-btn"><Heart/><i>{wishlist.length}</i></Link>
            <button aria-label="Account" onClick={() => setAccountOpen(true)} className="icon-btn"><UserRound/></button>
            <Link aria-label="Shopping bag" href="/cart" className="icon-btn bag"><ShoppingBag/><i>{count}</i></Link>
          </div>
        </div>

        <div className={"mega-menu " + (shopOpen ? "is-open" : "")} onMouseLeave={() => { if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) setShopOpen(false); }} aria-hidden={!shopOpen}>
          <div className="mega-menu-inner">
            <div className="mega-menu-links">
              <span className="eyebrow">SHOP THE COLLECTION</span>
              <div>{shopLinks.map(([label, href]) => <Link key={label} href={href} tabIndex={shopOpen ? 0 : -1} onClick={closeNavigation}>{label}<ArrowUpRight size={13}/></Link>)}</div>
            </div>
            <Link className="mega-menu-feature" href="/shop?sort=new" tabIndex={shopOpen ? 0 : -1} onClick={closeNavigation}>
              <span>THE NEW SEASON</span><strong>Everyday,<br/>considered.</strong><i>Explore new arrivals <ArrowUpRight size={14}/></i>
            </Link>
          </div>
        </div>

        <div className={"header-search-panel " + (searchOpen ? "is-open" : "")} aria-hidden={!searchOpen}>
          <form action="/shop" method="get" role="search">
            <Search size={18}/><input type="search" name="q" placeholder="What are you looking for?" aria-label="Search products" tabIndex={searchOpen ? 0 : -1}/>
            <button type="submit" tabIndex={searchOpen ? 0 : -1}>Search <ArrowUpRight size={14}/></button>
          </form>
        </div>
      </header>

      {accountOpen && (
        <div className="account-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setAccountOpen(false); }}>
          <section className="account-dialog" role="dialog" aria-modal="true" aria-labelledby="account-title">
            <button className="account-close" aria-label="Close account" onClick={() => setAccountOpen(false)}><X size={20}/></button>
            <span className="eyebrow">YOUR VELORE ACCOUNT</span>
            {user ? <>
              <h2 id="account-title">Welcome back.</h2><p>{user.email}</p><button className="account-primary" onClick={signOut}>Sign out</button>
            </> : <>
              <h2 id="account-title">{mode === "login" ? "Good to see you." : "Make it personal."}</h2>
              <p>Sign in to keep your VELORE experience together.</p>
              <div className="account-tabs">
                {(["login", "signup"] as const).map((item) => <button key={item} className={mode === item ? "active" : ""} onClick={() => { setMode(item); setMessage(""); }}>{item === "login" ? "Log in" : "Create account"}</button>)}
              </div>
              <form onSubmit={submit} className="account-form">
                {mode === "signup" && <label>Full name<input required value={name} onChange={(event) => setName(event.target.value)} autoComplete="name"/></label>}
                <label>Email address<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email"/></label>
                <label>Password<input required minLength={8} type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === "login" ? "current-password" : "new-password"}/></label>
                <button className="account-primary" disabled={busy || !supabase} type="submit">{busy ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}</button>
              </form>
            </>}
            {message && <p className="account-message" role="status">{message}</p>}
            {!supabase && <p className="account-warning">Add Supabase credentials in Vercel to activate authentication.</p>}
          </section>
        </div>
      )}
    </>
  );
}
