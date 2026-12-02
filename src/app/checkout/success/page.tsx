"use client";
import { useEffect,useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
type Order={id:string;name:string;email:string;total:number};
export default function Success(){const [order,setOrder]=useState<Order|null>(null);useEffect(()=>{const raw=sessionStorage.getItem("velore-last-order");if(raw){try{setOrder(JSON.parse(raw) as Order)}catch{setOrder(null)}}},[]);return <main className="container success"><CheckCircle2 size={46} strokeWidth={1}/><span className="eyebrow">Order confirmed</span><h1>Thank you{order?`, ${order.name.split(" ")[0]}`:""}.</h1><p>Your demo order {order?.id||"has been placed"} successfully. This is a portfolio demonstration; no payment was processed.</p>{order&&<p className="eyebrow">Order total · ${order.total.toFixed(2)}</p>}<Link href="/shop" className="button">Continue exploring</Link></main>}
