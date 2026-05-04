"use client";
import { useEffect, useState } from "react";
export default function NotFound() {
  const [t, setT] = useState(false);
  useEffect(() => { setTimeout(() => setT(true), 100); }, []);
  return (
    <div style={{ minHeight:"100vh", background:"#00000a", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:24, fontFamily:"Syne, sans-serif" }}>
      <div className="font-display" style={{ fontSize:"8rem", fontWeight:700, lineHeight:1, background:"linear-gradient(135deg,#f0c850,#d4a843,#7a5e20)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text", opacity: t?1:0, transform: t?"none":"translateY(20px)", transition:"all 0.9s cubic-bezier(0.16,1,0.3,1)" }}>404</div>
      <p style={{ color:"rgba(168,160,154,0.6)", fontSize:"0.9rem", letterSpacing:"0.1em" }}>This page doesn't exist. The destination does.</p>
      <a href="/" style={{ padding:"14px 32px", background:"linear-gradient(135deg,#d4a843,#f0c850)", color:"#00000a", fontWeight:700, fontSize:"0.7rem", letterSpacing:"0.15em", textTransform:"uppercase", textDecoration:"none" }}>Return to American Dream</a>
    </div>
  );
}
