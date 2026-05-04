"use client";
import { useState, useEffect } from "react";
import { X, Menu } from "lucide-react";

const sections = [
  { id:"hero",label:"Home",n:"00" },
  { id:"why",label:"Why American Dream",n:"01" },
  { id:"retail",label:"Retail & Leasing",n:"02" },
  { id:"luxury",label:"Luxury Wing",n:"03" },
  { id:"dining",label:"Dining & Lifestyle",n:"04" },
  { id:"attractions",label:"Attractions",n:"05" },
  { id:"events",label:"Events & Platform",n:"06" },
  { id:"sponsorship",label:"Partnerships",n:"07" },
  { id:"contact",label:"Connect",n:"08" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      const found = sections.findIndex(s => {
        const el = document.getElementById(s.id);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= 120 && r.bottom > 120;
      });
      if (found !== -1) setActive(sections[found].id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      <nav style={{
        position:"fixed",top:0,left:0,right:0,zIndex:50,
        padding:"20px 6vw",
        display:"flex",alignItems:"center",justifyContent:"space-between",
        background: scrolled ? "rgba(0,0,10,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(212,168,67,0.08)" : "none",
        transition:"all 0.5s cubic-bezier(0.16,1,0.3,1)"
      }}>
        <button onClick={() => go("hero")} style={{background:"none",border:"none",cursor:"none"}}>
          <div className="font-display" style={{
            fontSize:"1rem",letterSpacing:"0.12em",
            background:"linear-gradient(135deg,#f0c850,#d4a843)",
            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",
            fontWeight:600
          }}>AMERICAN DREAM</div>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {["why","retail","attractions","events","contact"].map(id => (
            <button key={id} onClick={() => go(id)}
              className="nav-link" style={{background:"none",border:"none",fontSize:"0.6rem"}}>
              {sections.find(s=>s.id===id)?.label}
            </button>
          ))}
        </div>

        <button onClick={() => setOpen(true)}
          style={{display:"flex",alignItems:"center",gap:8,background:"none",border:"none",cursor:"none",color:"rgba(212,168,67,0.8)"}}>
          <span className="font-mono hidden sm:block" style={{fontSize:"0.6rem",letterSpacing:"0.2em",textTransform:"uppercase"}}>Menu</span>
          <Menu size={16}/>
        </button>
      </nav>

      {/* Overlay */}
      {open && (
        <div onClick={() => setOpen(false)} style={{
          position:"fixed",inset:0,zIndex:60,
          background:"rgba(0,0,10,0.6)",backdropFilter:"blur(8px)",
          animation:"fadeIn 0.3s ease"
        }}/>
      )}

      {/* Drawer */}
      <div style={{
        position:"fixed",top:0,right:0,bottom:0,zIndex:70,
        width:"min(380px,90vw)",
        background:"rgba(3,3,15,0.98)",
        borderLeft:"1px solid rgba(212,168,67,0.1)",
        backdropFilter:"blur(40px)",
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition:"transform 0.5s cubic-bezier(0.76,0,0.24,1)",
        padding:"32px",display:"flex",flexDirection:"column",gap:0
      }}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:32}}>
          <span className="font-mono" style={{fontSize:"0.58rem",color:"rgba(168,160,154,0.4)",letterSpacing:"0.25em",textTransform:"uppercase"}}>Navigate</span>
          <button onClick={()=>setOpen(false)} style={{background:"none",border:"none",cursor:"none",color:"rgba(168,160,154,0.4)"}}>
            <X size={16}/>
          </button>
        </div>
        <div style={{height:1,background:"linear-gradient(90deg,transparent,rgba(212,168,67,0.2),transparent)",marginBottom:32}}/>
        {sections.map((s,i)=>(
          <button key={s.id} onClick={()=>go(s.id)} style={{
            background:"none",border:"none",cursor:"none",
            display:"flex",alignItems:"baseline",gap:16,
            padding:"16px 0",
            borderBottom:"1px solid rgba(255,255,255,0.03)",
            textAlign:"left",width:"100%",
            opacity: 0,
            animation: open ? `slideIn 0.4s cubic-bezier(0.16,1,0.3,1) ${i*0.05+0.1}s forwards` : "none"
          }}>
            <span className="font-mono" style={{fontSize:"0.6rem",color:"rgba(212,168,67,0.3)",width:24}}>{s.n}</span>
            <span className="font-display" style={{
              fontSize:"1.4rem",fontWeight:400,letterSpacing:"-0.01em",
              color: active===s.id ? "#d4a843" : "rgba(162,152,142,0.8)"
            }}>{s.label}</span>
          </button>
        ))}
        <div style={{marginTop:"auto",paddingTop:32}}>
          <button onClick={()=>go("contact")} className="mag-btn mag-btn-primary" style={{width:"100%",justifyContent:"center"}}>
            <span>Book a Meeting</span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes slideIn{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:translateX(0)}}
      `}</style>
    </>
  );
}
