"use client";
import { useRef, useState, useEffect } from "react";
import { Check, ArrowRight } from "lucide-react";

function useInView(t=0.1){const ref=useRef<HTMLDivElement>(null);const[v,s]=useState(false);useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)s(true)},{threshold:t});if(ref.current)o.observe(ref.current);return()=>o.disconnect();},[t]);return{ref,v};}

const tiers=[
  {name:"Presenting Partner",tagline:"The name behind the name.",inv:"Upon Request",featured:true,color:"#d4a843",
   benefits:["Category exclusivity across all 3M sq ft","Property naming rights for select zones","Permanent branded installation space","Founding partner status in all comms","Priority access to all event inventory","Custom annual activation calendar","Board-level executive relationship","Cross-media amplification (OOH + digital)"]},
  {name:"Gold Partner",tagline:"Dominant presence. Real results.",inv:"From $2.5M/yr",featured:false,color:"#c09020",
   benefits:["Branded activation zone (2,500 sq ft)","10 anchor events per year","Digital & app integration","On-site product sampling rights","Co-branded content production","Quarterly audience reporting"]},
  {name:"Silver Partner",tagline:"Strategic. Targeted.",inv:"From $500K/yr",featured:false,color:"#808080",
   benefits:["Dedicated display in one zone","4 branded events per year","Digital placement on property app","Product sampling rights","Annual audience report"]},
];

const audience=[
  {val:"$124K",lab:"Median HHI",sub:"vs $82K national avg"},
  {val:"48%",lab:"Age 25–44",sub:"Primary decision-makers"},
  {val:"67%",lab:"College+",sub:"vs 38% national avg"},
  {val:"22%",lab:"International",sub:"Cross-cultural reach"},
  {val:"4.2×",lab:"Visits/yr",sub:"Repeat engagement"},
  {val:"91%",lab:"Social Active",sub:"Content amplification"},
];

export default function SponsorshipSection(){
  const{ref,v}=useInView(0.08);

  return(
    <section id="sponsorship" ref={ref} style={{
      position:"relative",zIndex:10,padding:"120px 6vw",
      background:"linear-gradient(to bottom,#03030f,#00000a)"
    }}>
      <div style={{position:"relative",zIndex:1}}>
        <div className="section-label mb-6" style={{opacity:v?1:0,transform:v?"none":"translateY(12px)",transition:"all 0.7s ease"}}>07 — Brand Partnerships</div>
        <h2 className="font-display" style={{
          fontSize:"clamp(2.5rem,5vw,4rem)",fontWeight:600,letterSpacing:"-0.025em",lineHeight:1.05,
          marginBottom:20,opacity:v?1:0,transform:v?"none":"translateY(30px)",transition:"all 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s"
        }}>
          55 million reasons<br/>
          <span style={{background:"linear-gradient(135deg,#f0c850,#d4a843)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>to partner with us.</span>
        </h2>
        <p style={{color:"rgba(168,160,154,0.7)",maxWidth:480,lineHeight:1.65,marginBottom:64,opacity:v?1:0,transition:"opacity 0.9s ease 0.2s"}}>
          America's most engaged, highest-income, most repeat-visiting consumer audience — in a fully immersive, controlled environment where your brand owns the moment.
        </p>

        {/* Audience data */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:2,marginBottom:64,
          opacity:v?1:0,transform:v?"none":"translateY(20px)",transition:"all 0.8s ease 0.3s"}}>
          {audience.map(a=>(
            <div key={a.lab} style={{padding:"24px 20px",background:"rgba(7,7,26,0.8)",border:"1px solid rgba(212,168,67,0.06)"}}>
              <div className="font-display" style={{fontSize:"1.8rem",fontWeight:600,color:"#d4a843",lineHeight:1}}>{a.val}</div>
              <div className="font-mono" style={{fontSize:"0.55rem",color:"#f2ede4",letterSpacing:"0.15em",textTransform:"uppercase",marginTop:6,marginBottom:3}}>{a.lab}</div>
              <div style={{fontSize:"0.7rem",color:"rgba(168,160,154,0.4)"}}>{a.sub}</div>
            </div>
          ))}
        </div>

        {/* Tier cards */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:2,marginBottom:48}}>
          {tiers.map((t,i)=>(
            <div key={t.name} className={`tier-v2 ${t.featured?"featured":""}`} style={{
              padding:"36px 28px",
              opacity:v?1:0,transform:v?"none":"translateY(24px)",
              transition:`all 0.9s cubic-bezier(0.16,1,0.3,1) ${0.4+i*0.12}s`
            }}>
              {t.featured&&(
                <div style={{marginBottom:16}}>
                  <span className="font-mono" style={{fontSize:"0.55rem",background:"#d4a843",color:"#00000a",padding:"3px 10px",letterSpacing:"0.2em",textTransform:"uppercase"}}>Most Sought After</span>
                </div>
              )}
              <h3 className="font-display" style={{fontSize:"1.6rem",fontWeight:600,letterSpacing:"-0.02em",color:"#f2ede4",marginBottom:4}}>{t.name}</h3>
              <p className="font-mono" style={{fontSize:"0.65rem",color:t.color,letterSpacing:"0.05em",fontStyle:"italic",marginBottom:16}}>{t.tagline}</p>
              <div style={{height:1,background:"linear-gradient(90deg,transparent,rgba(212,168,67,0.2),transparent)",marginBottom:20}}/>
              <div className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.4)",letterSpacing:"0.15em",textTransform:"uppercase",marginBottom:4}}>Investment</div>
              <div className="font-display" style={{fontSize:"1.4rem",color:"#d4a843",marginBottom:24}}>{t.inv}</div>
              <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:28}}>
                {t.benefits.map(b=>(
                  <div key={b} style={{display:"flex",alignItems:"flex-start",gap:10}}>
                    <Check size={11} color={t.color} style={{marginTop:2,flexShrink:0}}/>
                    <span style={{color:"rgba(168,160,154,0.7)",fontSize:"0.8rem",lineHeight:1.5}}>{b}</span>
                  </div>
                ))}
              </div>
              <button className="mag-btn mag-btn-ghost" style={{width:"100%",justifyContent:"center"}}
                onClick={()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}>
                <span>Request Proposal</span><ArrowRight size={12}/>
              </button>
            </div>
          ))}
        </div>

        {/* Bespoke note */}
        <div style={{
          textAlign:"center",padding:"48px 32px",
          border:"1px solid rgba(212,168,67,0.08)",
          background:"rgba(212,168,67,0.02)",
          opacity:v?1:0,transition:"opacity 0.9s ease 0.7s"
        }}>
          <p className="font-display" style={{fontSize:"1.2rem",fontStyle:"italic",color:"rgba(212,168,67,0.8)",marginBottom:12}}>
            "Every partnership we build is bespoke. No two brand relationships look alike."
          </p>
          <p style={{color:"rgba(168,160,154,0.5)",fontSize:"0.82rem",marginBottom:24}}>Our commercial team designs programs that match your objectives, audience, and budget precisely.</p>
          <button className="mag-btn mag-btn-primary" onClick={()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}>
            <span>Start the Conversation</span>
          </button>
        </div>
      </div>
    </section>
  );
}
