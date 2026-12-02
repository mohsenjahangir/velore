import { NextRequest, NextResponse } from "next/server";
export function GET(request:NextRequest){const email=request.nextUrl.searchParams.get("email")||"";if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return NextResponse.redirect(new URL("/",request.url));return NextResponse.redirect(new URL("/?subscribed=demo",request.url));}
