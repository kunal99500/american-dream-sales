"use client";
import { useRef, useEffect, useState } from "react";
import { useBreakpoint } from "./useBreakpoint";

function useInView(t=0.1){const ref=useRef<HTMLDivElement>(null);const[v,s]=useState(false);useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)s(true)},{threshold:t});if(ref.current)o.observe(ref.current);return()=>o.disconnect();},[t]);return{ref,v};}
const houses=["Hermès","Louis Vuitton","Gucci","Saks Fifth Avenue","Tiffany & Co.","Rolex","Balenciaga","Saint Laurent","Dolce & Gabbana","Versace","Burberry","Fendi"];

export default function LuxurySection(){
  const{ref,v}=useInView(0.1);
  const { isTablet } = useBreakpoint();
  return(
    <section id="luxury" ref={ref} style={{
      position:"relative",zIndex:10,padding:"120px 6vw",
      background:"radial-gradient(ellipse 80% 60% at 60% 50%,rgba(212,168,67,0.04) 0%,#07071a 60%)"
    }}>
      <div className="section-label mb-6" style={{opacity:v?1:0,transform:v?"none":"translateY(12px)",transition:"all 0.7s ease"}}>03 — The Luxury Wing</div>
      <div style={{display:"grid",gridTemplateColumns: isTablet ? "1fr" : "1fr 1fr",gap: isTablet ? 40 : 80,alignItems:"center",marginBottom:80}}>
        <div style={{opacity:v?1:0,transform:v?"none":"translateX(-30px)",transition:"all 1s cubic-bezier(0.16,1,0.3,1) 0.1s"}}>
          <h2 className="font-display" style={{
            fontSize:"clamp(3rem,6vw,5.5rem)",fontWeight:600,letterSpacing:"-0.03em",lineHeight:0.95,marginBottom:32
          }}>
            Where luxury<br/>
            <em style={{fontStyle:"italic",background:"linear-gradient(135deg,#f0c850,#d4a843)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>finds</em><br/>
            its home.
          </h2>
          <p style={{color:"rgba(168,160,154,0.75)",lineHeight:1.7,maxWidth:380,marginBottom:20,fontSize:"0.88rem"}}>
            The Luxury Wing is not an afterthought. It's a purpose-built, architecturally distinct environment designed from the ground up to match the exacting standards of the world's most prestigious houses.
          </p>
          <p style={{color:"rgba(168,160,154,0.75)",lineHeight:1.7,maxWidth:380,marginBottom:36,fontSize:"0.88rem"}}>
            Temperature-controlled. Acoustically tuned. Separately curated. Our luxury zone delivers retail theater that top-tier brands demand — with foot traffic standalone flagships only dream of.
          </p>
          <button className="mag-btn mag-btn-primary" onClick={()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}>
            <span>Inquire About Availability</span>
          </button>
        </div>
        <div style={{opacity:v?1:0,transform:v?"none":"translateX(30px)",transition:"all 1s cubic-bezier(0.16,1,0.3,1) 0.2s"}}>
          {[
            {val:"$285K",lab:"Avg HHI, Luxury Zone Visitor"},
            {val:"3.2 hrs",lab:"Avg Dwell Time, Luxury Wing"},
            {val:"2.8×",lab:"Luxury Spend vs National Avg"},
            {val:"40%",lab:"International Visitor Share"},
          ].map((s,i)=>(
            <div key={s.lab} style={{
              display:"flex",alignItems:"center",justifyContent:"space-between",
              padding:"20px 0",
              borderBottom:"1px solid rgba(212,168,67,0.08)",
              transitionDelay:`${0.3+i*0.08}s`
            }}>
              <span style={{color:"rgba(168,160,154,0.6)",fontSize:"0.85rem"}}>{s.lab}</span>
              <span className="font-display" style={{fontSize:"2rem",fontWeight:600,color:"#d4a843"}}>{s.val}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{opacity:v?1:0,transition:"opacity 0.9s ease 0.5s"}}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:20}}>
          <span className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.3)",letterSpacing:"0.2em",textTransform:"uppercase"}}>Current & Incoming Houses</span>
          <div style={{flex:1,height:1,background:"rgba(212,168,67,0.06)"}}/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:2}}>
          {houses.map(h=>(
            <div key={h} style={{
              padding:"18px 12px",background:"rgba(7,7,26,0.8)",border:"1px solid rgba(212,168,67,0.04)",
              textAlign:"center",cursor:"none",transition:"all 0.3s"
            }} onMouseEnter={e=>{(e.currentTarget as HTMLDivElement).style.borderColor="rgba(212,168,67,0.25)";(e.currentTarget as HTMLDivElement).style.background="rgba(15,15,35,0.9)";}}
              onMouseLeave={e=>{(e.currentTarget as HTMLDivElement).style.borderColor="rgba(212,168,67,0.04)";(e.currentTarget as HTMLDivElement).style.background="rgba(7,7,26,0.8)";}}>
              <span className="font-display" style={{fontSize:"0.85rem",color:"rgba(212,168,67,0.4)",letterSpacing:"0.08em"}}>{h}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{
        position:"relative",marginTop:60,padding:"48px",textAlign:"center",
        border:"1px solid rgba(212,168,67,0.1)",
        opacity:v?1:0,transition:"opacity 0.9s ease 0.6s"
      }}>
        {["tl","tr","bl","br"].map(p=>(
          <div key={p} style={{
            position:"absolute",width:28,height:28,
            top:p[0]==="t"?0:"auto",bottom:p[0]==="b"?0:"auto",
            left:p[1]==="l"?0:"auto",right:p[1]==="r"?0:"auto",
            borderTop:p[0]==="t"?"1px solid #d4a843":"none",
            borderBottom:p[0]==="b"?"1px solid #d4a843":"none",
            borderLeft:p[1]==="l"?"1px solid #d4a843":"none",
            borderRight:p[1]==="r"?"1px solid #d4a843":"none",
          }}/>
        ))}
        <p className="font-display" style={{fontSize:"1.2rem",fontStyle:"italic",color:"#f2ede4",maxWidth:560,margin:"0 auto",lineHeight:1.6,letterSpacing:"-0.01em"}}>
          "The only place in America where a luxury flagship can sit next to a world-class theme park and lose nothing in prestige."
        </p>
        <div style={{width:40,height:1,background:"linear-gradient(90deg,transparent,#d4a843,transparent)",margin:"20px auto 8px"}}/>
        <span className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.3)",letterSpacing:"0.2em",textTransform:"uppercase"}}>WWD, 2024</span>
      </div>
    </section>
  );
}
