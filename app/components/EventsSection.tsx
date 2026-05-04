"use client";
import { useRef, useEffect, useState } from "react";
import { Music, Briefcase, Tv, Calendar } from "lucide-react";

function useInView(t=0.1){const ref=useRef<HTMLDivElement>(null);const[v,s]=useState(false);useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)s(true)},{threshold:t});if(ref.current)o.observe(ref.current);return()=>o.disconnect();},[t]);return{ref,v};}

const types=[
  {icon:Music,title:"Concerts & Live Performance",specs:["4,000 capacity","Full rigging & lighting grid","Broadcast-ready A/V","VIP suite access"],body:"The American Dream Performance Stage hosts 200+ ticketed events per year. Emerging artists to global headliners. Full production infrastructure."},
  {icon:Briefcase,title:"Corporate & Brand Events",specs:["130,000 sq ft flex space","12 divisible zones","Dedicated freight access","On-site catering"],body:"130,000 sq ft of convention and exposition space — ideal for product launches, press events, and brand immersion at scale."},
  {icon:Tv,title:"Content & Media Production",specs:["Full photography permits","Drone airspace cleared","300M+ social impressions/yr","On-site production support"],body:"Netflix, ABC, and top retail brands have used the property as a backdrop for shoots, reality television, and influencer campaigns."},
  {icon:Calendar,title:"Seasonal Programming",specs:["52 annual anchor events","Proven traffic multipliers","Full production team","Co-marketing included"],body:"Year-round programming generates predictable, repeating foot traffic surges. 52 unique cultural moments per year."},
];

const highlights=[
  {n:"Nickelodeon Kids' Choice Pre-Show",y:"2024",t:"Entertainment"},
  {n:"NFL Draft Watch Party — MetLife Partnership",y:"2024",t:"Sports"},
  {n:"Holiday Spectacular — 12 Weeks",y:"2023",t:"Seasonal"},
  {n:"Fashion Week Pop-Up Village",y:"2024",t:"Fashion"},
  {n:"Samsung Galaxy Launch Activation",y:"2024",t:"Brand"},
  {n:"Global Food & Wine Festival",y:"2023",t:"F&B"},
];

export default function EventsSection(){
  const{ref,v}=useInView(0.08);
  const[hov,setHov]=useState<number|null>(null);

  return(
    <section id="events" ref={ref} style={{
      position:"relative",zIndex:10,padding:"120px 6vw",
      background:"linear-gradient(to bottom,#07071a,#03030f)"
    }}>
      <div className="grid-bg" style={{position:"absolute",inset:0,zIndex:0}}/>

      {/* Scroll-triggered background video — fades in when section enters view */}
      {v && (
        <div style={{
          position:"absolute",inset:0,zIndex:0,overflow:"hidden",
          opacity: v ? 0.12 : 0, transition:"opacity 1.5s ease"
        }}>
          <iframe
            src="https://www.youtube.com/embed/hRiWgx4sHGg?autoplay=1&mute=1&loop=1&playlist=hRiWgx4sHGg&controls=0&showinfo=0&rel=0&disablekb=1&playsinline=1"
            allow="autoplay"
            style={{
              position:"absolute",top:"50%",left:"50%",
              transform:"translate(-50%,-50%)",
              width:"177.78vh",height:"100vh",
              minWidth:"100vw",minHeight:"56.25vw",
              border:"none",filter:"saturate(0.3) brightness(0.5)",
              pointerEvents:"none"
            }}
            title="Events background"
          />
        </div>
      )}
      <div style={{position:"relative",zIndex:1}}>
        <div className="section-label mb-6" style={{opacity:v?1:0,transform:v?"none":"translateY(12px)",transition:"all 0.7s ease"}}>06 — Events & Platform</div>
        <h2 className="font-display" style={{
          fontSize:"clamp(2.5rem,5vw,4rem)",fontWeight:600,letterSpacing:"-0.025em",lineHeight:1.05,
          marginBottom:20,opacity:v?1:0,transform:v?"none":"translateY(30px)",transition:"all 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s"
        }}>
          A global platform,<br/>
          <span style={{background:"linear-gradient(135deg,#f0c850,#d4a843)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>not just a building.</span>
        </h2>
        <p style={{color:"rgba(168,160,154,0.7)",maxWidth:520,lineHeight:1.65,marginBottom:64,opacity:v?1:0,transition:"opacity 0.9s ease 0.2s"}}>
          American Dream hosted <strong style={{color:"#d4a843"}}>400+ events in 2024</strong> — generating over 300 million social impressions and international press coverage. This is where brands come to create cultural moments.
        </p>

        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:2,marginBottom:60}}>
          {types.map((e,i)=>{
            const Icon=e.icon;
            return(
              <div key={e.title}
                onMouseEnter={()=>setHov(i)} onMouseLeave={()=>setHov(null)}
                style={{
                  padding:"32px 28px",cursor:"none",
                  background: hov===i ? "rgba(15,15,35,0.95)" : "rgba(7,7,26,0.8)",
                  border:"1px solid rgba(255,255,255,0.04)",
                  borderColor: hov===i ? "rgba(212,168,67,0.2)" : "rgba(255,255,255,0.04)",
                  transition:"all 0.4s cubic-bezier(0.16,1,0.3,1)",
                  opacity:v?1:0,transform:v?"none":"translateY(24px)",
                  transitionDelay:`${0.3+i*0.08}s`
                }}>
                <Icon size={18} color="#d4a843" style={{marginBottom:20}}/>
                <h3 className="font-display" style={{
                  fontSize:"1.3rem",fontWeight:600,letterSpacing:"-0.01em",
                  color: hov===i ? "#d4a843" : "#f2ede4",marginBottom:12,transition:"color 0.3s"
                }}>{e.title}</h3>
                <p style={{color:"rgba(168,160,154,0.65)",fontSize:"0.82rem",lineHeight:1.6,marginBottom:20}}>{e.body}</p>
                <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                  {e.specs.map(s=>(
                    <span key={s} className="font-mono" style={{
                      fontSize:"0.55rem",color:"rgba(168,160,154,0.5)",
                      padding:"4px 8px",border:"1px solid rgba(212,168,67,0.1)",
                      letterSpacing:"0.1em"
                    }}>{s}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Past highlights */}
        <div style={{marginBottom:60,opacity:v?1:0,transition:"opacity 0.9s ease 0.5s"}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:20}}>
            <span className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.3)",letterSpacing:"0.2em",textTransform:"uppercase"}}>Recent Highlights</span>
            <div style={{flex:1,height:1,background:"rgba(212,168,67,0.06)"}}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:2}}>
            {highlights.map(h=>(
              <div key={h.n} style={{padding:"18px 20px",background:"rgba(7,7,26,0.7)",border:"1px solid rgba(255,255,255,0.03)"}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                  <span className="font-mono" style={{fontSize:"0.55rem",color:"#d4a843",letterSpacing:"0.15em",textTransform:"uppercase"}}>{h.t}</span>
                  <span className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.3)"}}>{h.y}</span>
                </div>
                <p style={{color:"rgba(168,160,154,0.7)",fontSize:"0.82rem",lineHeight:1.4}}>{h.n}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Booking CTA */}
        <div style={{
          display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:24,
          padding:"48px",
          background:"linear-gradient(135deg,rgba(212,168,67,0.06),transparent)",
          border:"1px solid rgba(212,168,67,0.12)",
          opacity:v?1:0,transform:v?"none":"translateY(20px)",transition:"all 0.9s ease 0.6s"
        }}>
          <div>
            <h3 className="font-display" style={{fontSize:"1.8rem",fontWeight:600,letterSpacing:"-0.02em",color:"#f2ede4",marginBottom:6}}>Ready to book the property?</h3>
            <p style={{color:"rgba(168,160,154,0.6)",fontSize:"0.85rem"}}>Talk to our events team about availability, floor plans, and pricing.</p>
          </div>
          <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
            <button className="mag-btn mag-btn-primary" onClick={()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}>
              <span>Book an Event</span>
            </button>
            <button className="mag-btn mag-btn-ghost"><span>Download Event Kit</span></button>
          </div>
        </div>
      </div>
    </section>
  );
}
