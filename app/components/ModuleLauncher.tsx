"use client";
import { useState } from "react";
import { Building2, Calculator, Users, FileText, ChevronUp } from "lucide-react";
import dynamic from "next/dynamic";

const VenueModule  = dynamic(() => import("../modules/VenueModule"),  { ssr: false });
const ROIModule    = dynamic(() => import("../modules/ROIModule"),    { ssr: false });
const SponsorModule= dynamic(() => import("../modules/SponsorModule"),{ ssr: false });
const LeaseModule  = dynamic(() => import("../modules/LeaseModule"),  { ssr: false });

const modules = [
  { id:"venue",   label:"Venue Deep-Dive",   icon:Building2,  desc:"Stage · Expo · Ice Rink" },
  { id:"lease",   label:"Leasing Paths",     icon:FileText,   desc:"Flagship · Luxury · Pop-Up · F&B" },
  { id:"roi",     label:"ROI Calculator",    icon:Calculator, desc:"Model your opportunity" },
  { id:"sponsor", label:"Sponsor Data",      icon:Users,      desc:"Audience · Activations · Media" },
];

export default function ModuleLauncher() {
  const [open, setOpen]     = useState<string|null>(null);
  const [dockOpen, setDock] = useState(false);

  return (
    <>
      <div style={{
        position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)",
        zIndex:90, display:"flex", flexDirection:"column", alignItems:"center",
      }}>
        {/* Toggle pill */}
        <button onClick={()=>setDock(d=>!d)} style={{
          background:"rgba(7,7,26,0.97)",
          border:"1px solid rgba(212,168,67,0.2)", borderBottom:"none",
          color:"#d4a843", padding:"9px 32px 7px",
          display:"flex", alignItems:"center", gap:10,
          cursor:"none", backdropFilter:"blur(20px)",
          borderRadius:"8px 8px 0 0", transition:"all 0.3s",
          fontFamily:"Syne Mono, monospace"
        }}>
          <ChevronUp size={11} style={{transform:dockOpen?"rotate(180deg)":"none",transition:"transform 0.3s"}}/>
          <span style={{fontSize:"0.55rem",letterSpacing:"0.25em",textTransform:"uppercase"}}>
            {dockOpen ? "Close Modules" : "Explore Deep-Dive Modules"}
          </span>
          <div style={{display:"flex",gap:3}}>
            {[1,2,3,4].map(i=>(
              <div key={i} style={{width:4,height:4,borderRadius:"50%",background:`rgba(212,168,67,${0.2+i*0.15})`}}/>
            ))}
          </div>
        </button>

        {/* Tray */}
        <div style={{
          width:"min(760px,96vw)",
          background:"rgba(5,5,18,0.98)",
          border:"1px solid rgba(212,168,67,0.15)",
          backdropFilter:"blur(40px)",
          transform: dockOpen ? "translateY(0)" : "translateY(calc(100% + 1px))",
          transition:"transform 0.45s cubic-bezier(0.16,1,0.3,1)",
          overflow:"hidden"
        }}>
          {/* Tray header */}
          <div style={{padding:"12px 24px",borderBottom:"1px solid rgba(212,168,67,0.06)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <span className="font-mono" style={{fontSize:"0.5rem",color:"rgba(212,168,67,0.35)",letterSpacing:"0.25em",textTransform:"uppercase"}}>Phase 2 — Interactive Deep-Dive Modules</span>
            <span className="font-mono" style={{fontSize:"0.5rem",color:"rgba(168,160,154,0.2)",letterSpacing:"0.15em"}}>click to open</span>
          </div>
          {/* Module buttons */}
          <div style={{display:"flex"}}>
            {modules.map((m,i)=>{
              const Icon=m.icon;
              return(
                <button key={m.id} onClick={()=>{setOpen(m.id);setDock(false);}} style={{
                  flex:1, display:"flex", flexDirection:"column", alignItems:"flex-start", gap:6,
                  padding:"18px 16px", background:"transparent", border:"none",
                  borderRight: i<modules.length-1 ? "1px solid rgba(212,168,67,0.05)" : "none",
                  cursor:"none", textAlign:"left", transition:"background 0.25s"
                }}
                onMouseEnter={e=>{(e.currentTarget as HTMLButtonElement).style.background="rgba(212,168,67,0.06)"}}
                onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.background="transparent"}}>
                  <Icon size={13} color="#d4a843"/>
                  <span style={{color:"#f2ede4",fontSize:"0.75rem",fontWeight:600,fontFamily:"Syne,sans-serif"}}>{m.label}</span>
                  <span className="font-mono" style={{fontSize:"0.48rem",color:"rgba(168,160,154,0.3)",letterSpacing:"0.08em"}}>{m.desc}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modules */}
      <VenueModule   open={open==="venue"}   onClose={()=>setOpen(null)}/>
      <LeaseModule   open={open==="lease"}   onClose={()=>setOpen(null)}/>
      <ROIModule     open={open==="roi"}     onClose={()=>setOpen(null)}/>
      <SponsorModule open={open==="sponsor"} onClose={()=>setOpen(null)}/>
    </>
  );
}
