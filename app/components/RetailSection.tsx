"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";

function useInView(t=0.1){const ref=useRef<HTMLDivElement>(null);const[v,s]=useState(false);useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)s(true)},{threshold:t});if(ref.current)o.observe(ref.current);return()=>o.disconnect();},[t]);return{ref,v};}

const paths=[
  {id:"flagship",label:"Flagship Anchor",icon:"◈",color:"#d4a843",
   headline:"Own the main stage.",
   body:"Anchor-level visibility where 55M annual visitors flow. Ground-floor double-height positions — designed to be seen from every vantage point in the property.",
   specs:["Up to 50,000 sq ft","Double-height ceilings","Prime atrium frontage","Priority media placement","Co-tenancy: Hermès, Saks, LVMH"]},
  {id:"luxury",label:"Luxury Wing",icon:"◇",color:"#f0c850",
   headline:"Prestige, undiluted.",
   body:"A fully separate luxury corridor with dedicated entry flows, controlled environment, and an audience that spent $285K+ household income to get there.",
   specs:["Separate architecture","Scent + sound control","$285K avg HHI visitor","3.2 hr avg dwell","Custom fit-out consultation"]},
  {id:"popup",label:"Pop-Up & Drop",icon:"◉",color:"#4af0ff",
   headline:"Create the moment.",
   body:"Short-term positions for digital-native brands, collab launches, and limited-edition concepts. We've launched 40+ brands from DTC to physical.",
   specs:["90-day to 12-month terms","Turnkey build-out available","High-traffic atrium positions","Social content production","Zero long-term commitment"]},
  {id:"fnb",label:"Food & Beverage",icon:"◎",color:"#d4a843",
   headline:"Dining is the destination.",
   body:"The Moxy food hall, signature restaurants, and café-format anchors. $900+ per sq ft average F&B revenue. Two anchor positions remain.",
   specs:["The Moxy — 30 concepts","$42 avg F&B per visitor","$900+/sqft avg revenue","Outdoor terrace access","Celebrity chef adjacency"]},
];

const tenants=["Hermès","Saks Fifth Avenue","Zara","H&M","Uniqlo","Louis Vuitton","Gucci","Primark","Lululemon","Apple","Rolex","Tiffany & Co.","Balenciaga","Saint Laurent","Burberry","Fendi"];

export default function RetailSection(){
  const{ref,v}=useInView(0.08);
  const[active,setActive]=useState("flagship");
  const curr=paths.find(p=>p.id===active)!;

  return(
    <section id="retail" ref={ref} style={{
      position:"relative",zIndex:10,
      padding:"120px 0",
      background:"linear-gradient(to bottom,#03030f,#07071a)"
    }}>
      {/* Double marquee */}
      <div style={{overflow:"hidden",marginBottom:80,display:"flex",flexDirection:"column",gap:2}}>
        <div style={{padding:"12px 0",borderTop:"1px solid rgba(212,168,67,0.06)",borderBottom:"1px solid rgba(212,168,67,0.06)"}}>
          <div className="marquee-left">
            {[...tenants,...tenants].map((t,i)=>(
              <span key={i} className="font-display" style={{
                fontSize:"0.8rem",color:"rgba(212,168,67,0.2)",
                padding:"0 28px",whiteSpace:"nowrap",letterSpacing:"0.1em"
              }}>{t} <span style={{color:"rgba(212,168,67,0.1)"}}>·</span></span>
            ))}
          </div>
        </div>
        <div style={{padding:"10px 0",borderBottom:"1px solid rgba(212,168,67,0.04)"}}>
          <div className="marquee-right">
            {[...tenants,...tenants].reverse().map((t,i)=>(
              <span key={i} className="font-mono" style={{
                fontSize:"0.6rem",color:"rgba(255,255,255,0.06)",
                padding:"0 24px",whiteSpace:"nowrap",letterSpacing:"0.2em",textTransform:"uppercase"
              }}>{t} <span>·</span></span>
            ))}
          </div>
        </div>
      </div>

      <div style={{padding:"0 6vw"}}>
        <div className="section-label mb-5" style={{opacity:v?1:0,transform:v?"none":"translateY(12px)",transition:"all 0.7s ease"}}>02 — Retail & Leasing</div>

        <h2 className="font-display" style={{
          fontSize:"clamp(2.5rem,5vw,4rem)",fontWeight:600,
          letterSpacing:"-0.025em",lineHeight:1.05,marginBottom:64,
          opacity:v?1:0,transform:v?"none":"translateY(30px)",
          transition:"all 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s"
        }}>
          Every category.<br/>
          <span style={{background:"linear-gradient(135deg,#f0c850,#d4a843)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Every opportunity.</span>
        </h2>

        {/* Tabs */}
        <div style={{display:"flex",gap:40,borderBottom:"1px solid rgba(255,255,255,0.05)",marginBottom:48,overflowX:"auto"}}>
          {paths.map(p=>(
            <button key={p.id} onClick={()=>setActive(p.id)}
              className="lease-tab-v2" style={{
                background:"none",border:"none",cursor:"none",
                borderBottom:`2px solid ${active===p.id?p.color:"transparent"}`,
                color:active===p.id?"#f2ede4":"rgba(168,160,154,0.5)",
                display:"flex",alignItems:"center",gap:8,paddingBottom:16
              }}>
              <span style={{color:active===p.id?p.color:"inherit",fontSize:"1rem"}}>{p.icon}</span>
              {p.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div key={active} style={{
          display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:60,alignItems:"start",
          animation:"fadeSlideIn 0.5s cubic-bezier(0.16,1,0.3,1)"
        }}>
          <div>
            <div style={{
              display:"inline-block",padding:"4px 12px",
              border:`1px solid ${curr.color}30`,
              background:`${curr.color}08`,
              marginBottom:20
            }}>
              <span className="font-mono" style={{fontSize:"0.55rem",color:curr.color,letterSpacing:"0.2em",textTransform:"uppercase"}}>{curr.label}</span>
            </div>
            <h3 className="font-display" style={{fontSize:"2.2rem",fontWeight:600,letterSpacing:"-0.02em",color:"#f2ede4",marginBottom:16,lineHeight:1.1}}>{curr.headline}</h3>
            <p style={{color:"rgba(168,160,154,0.8)",lineHeight:1.7,marginBottom:32,fontSize:"0.9rem"}}>{curr.body}</p>
            <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:36}}>
              {curr.specs.map((s,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:"1px solid rgba(255,255,255,0.04)"}}>
                  <div style={{width:5,height:5,borderRadius:"50%",background:curr.color,flexShrink:0}}/>
                  <span style={{color:"rgba(168,160,154,0.7)",fontSize:"0.85rem"}}>{s}</span>
                </div>
              ))}
            </div>
            <button className="mag-btn mag-btn-primary"
              onClick={()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}>
              <span>Inquire About {curr.label}</span><ArrowRight size={13}/>
            </button>
          </div>

          {/* Visual panel */}
          <div style={{
            position:"relative",aspectRatio:"4/3",
            background:"rgba(7,7,26,0.8)",
            border:"1px solid rgba(212,168,67,0.08)",
            overflow:"hidden"
          }}>
            {/* Grid lines */}
            <svg style={{position:"absolute",inset:0,width:"100%",height:"100%"}} opacity="0.06">
              <defs><pattern id="g2" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#d4a843" strokeWidth="0.5"/>
              </pattern></defs>
              <rect width="100%" height="100%" fill="url(#g2)"/>
            </svg>
            {/* Big letter */}
            <div style={{
              position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",
            }}>
              <div className="font-display" style={{
                fontSize:"10rem",fontWeight:700,lineHeight:1,
                color:`${curr.color}06`,transition:"color 0.5s"
              }}>{curr.icon}</div>
            </div>
            {/* Corner brackets */}
            {["top-0 left-0 border-t border-l","top-0 right-0 border-t border-r",
              "bottom-0 left-0 border-b border-l","bottom-0 right-0 border-b border-r"].map((c,i)=>(
              <div key={i} className={c} style={{position:"absolute",width:32,height:32,borderColor:`${curr.color}40`}}/>
            ))}
            {/* Bottom label */}
            <div style={{
              position:"absolute",bottom:20,left:20,right:20,
              borderTop:"1px solid rgba(212,168,67,0.1)",paddingTop:12
            }}>
              <span className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.3)",letterSpacing:"0.2em",textTransform:"uppercase"}}>
                Request floor plan & availability →
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`@keyframes fadeSlideIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
