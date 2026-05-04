"use client";
import { useRef, useEffect, useState } from "react";

function useInView(t=0.1){const ref=useRef<HTMLDivElement>(null);const[v,s]=useState(false);useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)s(true)},{threshold:t});if(ref.current)o.observe(ref.current);return()=>o.disconnect();},[t]);return{ref,v};}

const concepts=[
  {n:"01",name:"The Moxy",type:"Elevated Food Hall",body:"30 chef-driven concepts across 20,000 sq ft — the most ambitious food hall to open in New Jersey."},
  {n:"02",name:"Stella's",type:"Fine Dining",body:"Signature fine dining with panoramic views over the property's main atrium. Reservation-required from day one."},
  {n:"03",name:"Don Pancho's",type:"Mexican Craft Kitchen",body:"Artisan Mexican cuisine with a full mezcal bar. Voted Best F&B Concept, 2024 Retail Environment Awards."},
  {n:"04",name:"Sugar Factory",type:"Celebrity Lifestyle Brand",body:"The globally recognized confection and dining concept — exclusive to the tri-state area."},
  {n:"05",name:"Angry Crab",type:"Seafood Experience",body:"Immersive Cajun-style seafood built for viral moments. Social dining at its most photogenic."},
  {n:"06",name:"Coming Soon",type:"Michelin-Noted Concept",body:"A category-defining culinary partnership in final negotiations. Announcement Q3 2025."},
];

export default function DiningSection(){
  const{ref,v}=useInView(0.08);
  const[hov,setHov]=useState<string|null>(null);

  return(
    <section id="dining" ref={ref} style={{
      position:"relative",zIndex:10,padding:"120px 6vw",
      background:"linear-gradient(to bottom,#00000a,#07071a)"
    }}>
      <div className="section-label mb-6" style={{opacity:v?1:0,transform:v?"none":"translateY(12px)",transition:"all 0.7s ease"}}>04 — Dining & Lifestyle</div>
      <div style={{display:"flex",flexWrap:"wrap",alignItems:"flex-end",justifyContent:"space-between",gap:24,marginBottom:20}}>
        <h2 className="font-display" style={{
          fontSize:"clamp(2.5rem,5vw,4rem)",fontWeight:600,letterSpacing:"-0.025em",lineHeight:1.05,
          opacity:v?1:0,transform:v?"none":"translateY(30px)",transition:"all 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s"
        }}>
          Food as the reason<br/>
          <span style={{background:"linear-gradient(135deg,#f0c850,#d4a843)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>to come back.</span>
        </h2>
        <div style={{display:"flex",gap:36,opacity:v?1:0,transition:"opacity 0.8s ease 0.2s"}}>
          {[{v:"40+",l:"Concepts"},{v:"$42",l:"Avg F&B / Visitor"},{v:"$900+",l:"Sales / Sq Ft"}].map(s=>(
            <div key={s.l} style={{textAlign:"center"}}>
              <div className="font-display" style={{fontSize:"2rem",fontWeight:600,color:"#d4a843"}}>{s.v}</div>
              <div className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.4)",letterSpacing:"0.15em",textTransform:"uppercase",marginTop:3}}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{height:1,background:"linear-gradient(90deg,transparent,rgba(212,168,67,0.12),transparent)",marginBottom:48}}/>

      {/* Concept rows */}
      <div style={{display:"flex",flexDirection:"column",gap:0,marginBottom:64}}>
        {concepts.map((c,i)=>(
          <div key={c.n}
            onMouseEnter={()=>setHov(c.n)} onMouseLeave={()=>setHov(null)}
            style={{
              display:"flex",flexWrap:"wrap",alignItems:"center",gap:24,
              padding:"22px 0",cursor:"none",
              borderBottom:"1px solid rgba(255,255,255,0.04)",
              borderBottomColor: hov===c.n ? "rgba(212,168,67,0.15)" : "rgba(255,255,255,0.04)",
              transition:"all 0.3s",
              opacity:v?1:0,transform:v?"none":"translateX(-16px)",
              transitionDelay:`${0.3+i*0.07}s`
            }}>
            <span className="font-mono" style={{width:24,fontSize:"0.58rem",color:"rgba(212,168,67,0.3)",flexShrink:0}}>{c.n}</span>
            <h3 className="font-display" style={{
              fontSize:"1.5rem",fontWeight:600,letterSpacing:"-0.01em",width:180,flexShrink:0,
              color: hov===c.n ? "#d4a843" : "#f2ede4",transition:"color 0.3s"
            }}>{c.name}</h3>
            <span className="font-mono" style={{fontSize:"0.6rem",color:"rgba(212,168,67,0.6)",letterSpacing:"0.12em",textTransform:"uppercase",width:160,flexShrink:0}}>{c.type}</span>
            <p style={{color:"rgba(168,160,154,0.55)",fontSize:"0.82rem",lineHeight:1.55,flex:1}}>{c.body}</p>
            <span style={{color:"#d4a843",opacity:hov===c.n?1:0,transition:"opacity 0.2s",flexShrink:0}}>→</span>
          </div>
        ))}
      </div>

      {/* Opportunities */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:2,
        opacity:v?1:0,transform:v?"none":"translateY(20px)",transition:"all 0.9s ease 0.5s"}}>
        {[
          {h:"Anchor Positions",b:"Two ground-floor atrium positions remain — 5,000+ sq ft each with direct attraction adjacency."},
          {h:"Moxy Residency",b:"Rotating chef residency slots for press-worthy limited-engagement concepts. Applications open."},
          {h:"Event Catering",b:"Exclusive category catering rights available for 400+ annual events. Lock in before Q4."},
        ].map(o=>(
          <div key={o.h} style={{padding:"28px 24px",background:"rgba(212,168,67,0.04)",border:"1px solid rgba(212,168,67,0.08)"}}>
            <h4 className="font-display" style={{fontSize:"1.1rem",color:"#d4a843",marginBottom:10,letterSpacing:"-0.01em"}}>{o.h}</h4>
            <p style={{color:"rgba(168,160,154,0.6)",fontSize:"0.8rem",lineHeight:1.6}}>{o.b}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
