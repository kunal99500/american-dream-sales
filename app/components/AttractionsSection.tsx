"use client";
import { useRef, useState, useEffect } from "react";

function useInView(t=0.1){const ref=useRef<HTMLDivElement>(null);const[v,s]=useState(false);useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)s(true)},{threshold:t});if(ref.current)o.observe(ref.current);return()=>o.disconnect();},[t]);return{ref,v};}

const items=[
  {n:"01",name:"Nickelodeon Universe",cat:"Indoor Theme Park",size:"8 Acres",body:"The largest indoor theme park in the Western Hemisphere. 35 rides, zero weather risk, 365-day operation. Families plan their entire trip around this.",color:"#ff6820",glyph:"◉"},
  {n:"02",name:"DreamWorks Water Park",cat:"Indoor Water Park",size:"550K sq ft",body:"North America's largest indoor water park. 40 slides built around beloved IP — the kind of draw that turns a shopping trip into a 6-hour family commitment.",color:"#2090e0",glyph:"◈"},
  {n:"03",name:"Big SNOW",cat:"Real-Snow Ski Slope",size:"180K sq ft",body:"America's only year-round indoor real-snow ski and snowboard experience. Nothing else like it on the continent. A genuine destination in its own right.",color:"#80c8f0",glyph:"◇"},
  {n:"04",name:"NHL Ice Rink",cat:"Olympic-Size Ice",size:"Full Rink",body:"Full Olympic-size ice open year-round for public skating, hockey leagues, brand activations, and private events. Completely programmable event space.",color:"#60a0d0",glyph:"◎"},
  {n:"05",name:"SEA LIFE Aquarium",cat:"Marine Experience",size:"Multi-Zone",body:"Thousands of sea creatures across immersive themed zones. From neon reef tanks to open ocean displays — a science-forward attraction for all ages.",color:"#1060a0",glyph:"◉"},
  {n:"06",name:"LEGOLAND Discovery",cat:"Family Entertainment",size:"Multi-Level",body:"An interactive LEGO world featuring 4D cinema, rides, and master-builder zones. The ultimate repeat-visit driver for young families.",color:"#f0c030",glyph:"◈"},
];

export default function AttractionsSection(){
  const{ref,v}=useInView(0.06);
  const[hovered,setHovered]=useState<string|null>(null);

  return(
    <section id="attractions" ref={ref} style={{
      position:"relative",zIndex:10,padding:"120px 6vw",
      background:"linear-gradient(to bottom,#07071a,#03030f)"
    }}>
      <div className="grid-bg" style={{position:"absolute",inset:0,zIndex:0}}/>
      <div style={{position:"relative",zIndex:1}}>

        <div className="section-label mb-6" style={{opacity:v?1:0,transform:v?"none":"translateY(12px)",transition:"all 0.7s ease"}}>05 — Attractions & Entertainment</div>

        <div style={{display:"flex",flexWrap:"wrap",alignItems:"flex-end",justifyContent:"space-between",gap:24,marginBottom:16}}>
          <h2 className="font-display" style={{
            fontSize:"clamp(2.5rem,5vw,4rem)",fontWeight:600,letterSpacing:"-0.025em",lineHeight:1.05,
            opacity:v?1:0,transform:v?"none":"translateY(30px)",transition:"all 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s"
          }}>
            No mall on earth<br/>
            <span style={{background:"linear-gradient(135deg,#f0c850,#d4a843)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>has this lineup.</span>
          </h2>
          <p style={{color:"rgba(168,160,154,0.7)",maxWidth:320,lineHeight:1.65,fontSize:"0.85rem",
            opacity:v?1:0,transition:"opacity 0.8s ease 0.2s"}}>
            Shoppers who visit an attraction stay <strong style={{color:"#d4a843"}}>2.3× longer</strong> and spend <strong style={{color:"#d4a843"}}>40% more</strong> than non-attraction visitors.
          </p>
        </div>

        {/* Pull quote bar */}
        <div style={{
          padding:"20px 28px",marginBottom:60,
          background:"rgba(212,168,67,0.04)",
          borderLeft:"2px solid #d4a843",
          opacity:v?1:0,transition:"opacity 0.9s ease 0.3s"
        }}>
          <p className="font-display" style={{fontSize:"1rem",fontStyle:"italic",color:"rgba(212,168,67,0.9)",letterSpacing:"-0.01em"}}>
            "American Dream attracted 45.6M visitors in 2024 — more than Disneyland."
          </p>
          <span className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.3)",letterSpacing:"0.2em",textTransform:"uppercase",display:"block",marginTop:6}}>
            Retail Insider, 2024 Annual Visitor Report
          </span>
        </div>

        {/* Cards */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:2}}>
          {items.map((item,i)=>(
            <div key={item.n}
              onMouseEnter={()=>setHovered(item.n)}
              onMouseLeave={()=>setHovered(null)}
              style={{
                position:"relative",overflow:"hidden",
                background: hovered===item.n ? "rgba(15,15,35,0.95)" : "rgba(7,7,26,0.9)",
                border:"1px solid rgba(255,255,255,0.04)",
                borderColor: hovered===item.n ? `${item.color}30` : "rgba(255,255,255,0.04)",
                padding:"32px 28px",cursor:"none",
                transition:"all 0.4s cubic-bezier(0.16,1,0.3,1)",
                opacity:v?1:0,transform:v?"none":"translateY(24px)",
                transitionDelay:`${0.4+i*0.07}s`
              }}>
              {/* BG glyph */}
              <div className="card-bg-number">{item.n}</div>

              <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:16}}>
                <div>
                  <span className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.35)",letterSpacing:"0.2em",textTransform:"uppercase",display:"block",marginBottom:6}}>{item.cat}</span>
                  <h3 className="font-display" style={{fontSize:"1.4rem",fontWeight:600,letterSpacing:"-0.01em",
                    color: hovered===item.n ? item.color : "#f2ede4",transition:"color 0.3s"}}>{item.name}</h3>
                </div>
                <span style={{fontSize:"1.5rem",color:item.color,opacity:0.6}}>{item.glyph}</span>
              </div>

              {/* Size badge */}
              <div style={{
                display:"inline-flex",alignItems:"center",gap:6,
                padding:"4px 10px",marginBottom:14,
                border:`1px solid ${item.color}25`,
                background:`${item.color}08`
              }}>
                <div style={{width:4,height:4,borderRadius:"50%",background:item.color}}/>
                <span className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.6)",letterSpacing:"0.15em"}}>{item.size}</span>
              </div>

              <p style={{color:"rgba(168,160,154,0.65)",fontSize:"0.82rem",lineHeight:1.65}}>{item.body}</p>

              {/* Reveal arrow */}
              <div style={{
                display:"flex",alignItems:"center",gap:6,
                marginTop:20,
                opacity: hovered===item.n ? 1 : 0,
                transform: hovered===item.n ? "none" : "translateX(-8px)",
                transition:"all 0.3s ease",
                color:item.color
              }}>
                <span className="font-mono" style={{fontSize:"0.6rem",letterSpacing:"0.15em",textTransform:"uppercase"}}>Explore</span>
                <span>→</span>
              </div>

              {/* Bottom color bar */}
              <div style={{
                position:"absolute",bottom:0,left:0,right:0,height:1,
                background:item.color,
                transform: hovered===item.n ? "scaleX(1)" : "scaleX(0)",
                transformOrigin:"left",transition:"transform 0.5s cubic-bezier(0.23,1,0.32,1)"
              }}/>
            </div>
          ))}
        </div>

        {/* Bottom activation banner */}
        <div style={{
          marginTop:60,padding:"48px",
          background:"linear-gradient(135deg,rgba(212,168,67,0.06),rgba(7,7,26,0.5))",
          border:"1px solid rgba(212,168,67,0.12)",
          display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:24,
          opacity:v?1:0,transform:v?"none":"translateY(20px)",
          transition:"all 0.9s cubic-bezier(0.16,1,0.3,1) 0.6s"
        }}>
          <div>
            <div className="font-mono" style={{fontSize:"0.6rem",color:"#d4a843",letterSpacing:"0.2em",textTransform:"uppercase",marginBottom:8}}>Brand Activation Zones</div>
            <h3 className="font-display" style={{fontSize:"1.8rem",fontWeight:600,letterSpacing:"-0.02em",color:"#f2ede4"}}>Put your brand inside the action.</h3>
            <p style={{color:"rgba(168,160,154,0.6)",fontSize:"0.82rem",marginTop:8,maxWidth:440,lineHeight:1.6}}>Dedicated activation zones adjacent to every major attraction intercept millions of engaged, high-dwell visitors per year.</p>
          </div>
          <button className="mag-btn mag-btn-primary" onClick={()=>document.getElementById("sponsorship")?.scrollIntoView({behavior:"smooth"})}>
            <span>Explore Sponsorships</span>
          </button>
        </div>
      </div>
    </section>
  );
}
