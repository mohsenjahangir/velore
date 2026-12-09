import type { Metadata } from "next";
import "./globals.css";
import "./motion.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Providers } from "@/components/Providers";
export const metadata: Metadata = {title:"VELORE — Fewer, Better Things",description:"A considered wardrobe of modern essentials.",icons:{icon:"/icon.svg",shortcut:"/icon.svg",apple:"/icon.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Providers><Header/>{children}<Footer/></Providers></body></html>}
