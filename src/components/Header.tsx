"use client";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { Menu, X, ShoppingBag, Heart, UserRound, Search } from "lucide-react";
import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";
import { useStore } from "@/store/useStore";
let authClient: SupabaseClient | null = null;
function getAuthClient() {
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if(!url||!key)return null;
 if(!authClient)authClient=createClient(url,key);
 return authClient;
}
export default function Header(){
 const [open,setOpen]=useState(false),[accountOpen,setAccountOpen]=useState(false);
 const [mode,setMode]=useState<"login"|"signup">("login"),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[name,setName]=useState(""),[message,setMessage]=useState(""),[busy,setBusy]=useState(false),[user,setUser]=useState<User|null>(null);
 const supabase=getAuthClient();
 const cart=useStore(s=>s.cart),wishlist=useStore(s=>s.wishlist),count=cart.reduce((n,x)=>n+x.quantity,0);
 useEffect(()=>{if(!supabase)return;supabase.auth.getUser().then(({data})=>setUser(data.user));const {data}=supabase.auth.onAuthStateChange((_event,session)=>setUser(session?.user??null));return()=>data.subscription.unsubscribe();},[supabase]);
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(!supabase)return;setBusy(true);setMessage("");const result=mode==="signup"?await supabase.auth.signUp({email,password,options:{data:{full_name:name}}}):await supabase.auth.signInWithPassword({email,password});setBusy(false);setMessage(result.error?result.error.message:mode==="signup"&&!result.data.session?"Check your email to confirm your account.":"You're signed in.");}
 async function signOut(){if(supabase)await supabase.auth.signOut();setMessage("Signed out.");}
 const links=[["Shop","/shop"],["New arrivals","/shop?sort=new"],["Journal","/journal"],["Our story","/#story"]];
 return <>
 <header className="header"><div className="header-inner">
  <button className="icon-btn mobile-menu" aria-label="Toggle menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  <Link href="/" className="wordmark">VELORE<span>.</span></Link>
  <nav className={`nav ${open?"nav-open":""}`}>{links.map(([t,h])=><Link key={t} href={h} onClick={()=>setOpen(false)}>{t}</Link>)}</nav>
  <form className="header-search" action="/shop" method="get" role="search" aria-label="Search VELORE products">
   <Search size={16} aria-hidden="true"/>
   <input type="search" name="q" placeholder="Search the collection…" aria-label="Search products by name or category"/>
   <button type="submit">Search</button>
  </form>
  <div className="header-actions"><Link aria-label="Wishlist" href="/wishlist" className="icon-btn"><Heart/><i>{wishlist.length}</i></Link><button aria-label="Account" onClick={()=>setAccountOpen(true)} className="icon-btn"><UserRound/></button><Link aria-label="Shopping bag" href="/cart" className="icon-btn bag"><ShoppingBag/><i>{count}</i></Link></div>
 </div></header>
 {accountOpen&&<div role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setAccountOpen(false)}} style={{position:"fixed",inset:0,zIndex:1000,background:"rgba(20,19,17,.55)",display:"grid",placeItems:"center",padding:18}}>
 <section role="dialog" aria-modal="true" aria-labelledby="account-title" style={{width:"min(100%,440px)",background:"#fff",color:"#24231f",padding:"clamp(24px,5vw,40px)",position:"relative",boxShadow:"0 20px 70px #0003"}}>
 <button aria-label="Close account" onClick={()=>setAccountOpen(false)} style={{position:"absolute",right:18,top:18}}><X size={20}/></button>
 <span style={{fontSize:10,letterSpacing:".18em"}}>YOUR VELORE ACCOUNT</span>
 {user?<><h2 id="account-title" style={{fontFamily:"Georgia,serif",fontSize:34,margin:"18px 0 8px"}}>Welcome back.</h2><p style={{fontSize:13,color:"#777"}}>{user.email}</p><button onClick={signOut} style={primary}>Sign out</button></>:<>
 <h2 id="account-title" style={{fontFamily:"Georgia,serif",fontSize:34,margin:"18px 0 8px"}}>{mode==="login"?"Good to see you.":"Make it personal."}</h2>
 <p style={{fontSize:13,color:"#777",marginBottom:22}}>Sign in to keep your VELORE experience together.</p>
 <div style={{display:"flex",gap:22,borderBottom:"1px solid #e8e4de",marginBottom:20}}>{(["login","signup"] as const).map(x=><button key={x} onClick={()=>{setMode(x);setMessage("");}} style={{paddingBottom:10,borderBottom:mode===x?"2px solid #24231f":"2px solid transparent",fontSize:13}}>{x==="login"?"Log in":"Create account"}</button>)}</div>
 <form onSubmit={submit} style={{display:"grid",gap:14}}>
 {mode==="signup"&&<label style={label}>Full name<input required value={name} onChange={e=>setName(e.target.value)} style={field} autoComplete="name"/></label>}
 <label style={label}>Email address<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} style={field} autoComplete="email"/></label>
 <label style={label}>Password<input required minLength={8} type="password" value={password} onChange={e=>setPassword(e.target.value)} style={field} autoComplete={mode==="login"?"current-password":"new-password"}/></label>
 <button disabled={busy||!supabase} type="submit" style={{...primary,opacity:busy || !supabase ? 0.6 : 1}}>{busy?"Please wait…":mode==="login"?"Log in":"Create account"}</button>
 </form></>}
 {message&&<p role="status" style={{fontSize:12,marginTop:16,color:"#55705d"}}>{message}</p>}
 {!supabase&&<p style={{fontSize:11,color:"#9b5b35",marginTop:16}}>Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to Vercel to activate authentication.</p>}
 </section></div>}
 </>;
}
const label={display:"grid",gap:7,fontSize:12} as const;
const field={width:"100%",padding:"12px",border:"1px solid #d9d4cc",background:"#fff",color:"#24231f",outlineOffset:2} as const;
const primary={width:"100%",marginTop:8,padding:"14px 18px",background:"#24231f",color:"#fff",fontSize:12,letterSpacing:".08em",textTransform:"uppercase" as const};
