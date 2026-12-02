"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useStore } from "@/store/useStore";
const schema=z.object({email:z.string().email(),password:z.string().min(6,"Use at least 6 characters")});
type Values=z.infer<typeof schema>;
export default function Login(){const router=useRouter();const login=useStore(s=>s.login);const {register,handleSubmit,formState:{errors}}=useForm<Values>({resolver:zodResolver(schema)});const submit=(v:Values)=>{login({name:v.email.split("@")[0].replace(/[._-]/g," "),email:v.email,phone:""});router.push("/account")};return <main className="container"><form className="auth-card" onSubmit={handleSubmit(submit)}><span className="eyebrow">Welcome back</span><h1>Sign in</h1><div className="notice">Demo authentication only. Any valid email and password (6+ characters) will work.</div><div className="form-field"><label>Email</label><input {...register("email")} placeholder="you@example.com"/>{errors.email&&<span className="error">{errors.email.message}</span>}</div><div className="form-field"><label>Password</label><input type="password" {...register("password")} placeholder="••••••••"/>{errors.password&&<span className="error">{errors.password.message}</span>}</div><button className="button">Sign in</button><p className="stock">New to VELORE? <Link href="/register" style={{textDecoration:"underline"}}>Create an account</Link></p></form></main>}
