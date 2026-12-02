"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useStore } from "@/store/useStore";
const schema=z.object({name:z.string().min(2),email:z.string().email(),password:z.string().min(6,"Use at least 6 characters")});
type Values=z.infer<typeof schema>;
export default function Register(){const router=useRouter();const login=useStore(s=>s.login);const {register,handleSubmit,formState:{errors}}=useForm<Values>({resolver:zodResolver(schema)});return <main className="container"><form className="auth-card" onSubmit={handleSubmit(v=>{login({name:v.name,email:v.email,phone:""});router.push("/account")})}><span className="eyebrow">Join VELORE</span><h1>Create account</h1><div className="notice">This creates a local demo session only, not a secure account.</div><div className="form-field"><label>Full name</label><input {...register("name")}/>{errors.name&&<span className="error">Please enter your name.</span>}</div><div className="form-field"><label>Email</label><input {...register("email")}/>{errors.email&&<span className="error">Enter a valid email.</span>}</div><div className="form-field"><label>Password</label><input type="password" {...register("password")}/>{errors.password&&<span className="error">{errors.password.message}</span>}</div><button className="button">Create account</button><p className="stock">Already registered? <Link href="/login" style={{textDecoration:"underline"}}>Sign in</Link></p></form></main>}
