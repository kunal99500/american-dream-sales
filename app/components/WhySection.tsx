"use client";
import { useEffect, useRef, useState } from "react";

function useInView(threshold=0.15){
  const ref=useRef<HTMLDivElement>(null);
  const [v,setV]=useState(false);
  useEffect(()=>{
    const ob=new IntersectionObserver(([e])=>{if(e.isIntersecting)setV(true)},{threshold});
    if(ref.current)ob.observe(ref.current);
    return()=>ob.disconnect();
  },[threshold]);
  return{ref,v};
}

function useCounter(target:number,dur=2000,start=false){
  const [c,setC]=useState(0);
  useEffect(()=>{
    if(!start)return;
    const t0=Date.now();
    const tick=()=>{
      const p=Math.min((Date.now()-t0)/dur,1);
      const e=1-Math.pow(1-p,4);
      setC(Math.round(e*target));
      if(p<1)requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  },[target,dur,start]);
  return c;
}

function TiltCard({children,delay=0}:{children:React.ReactNode;delay?:number}){
  const ref=useRef<HTMLDivElement>(null);
  const handleMove=(e:React.MouseEvent<HTMLDivElement>)=>{
    const r=ref.current!.getBoundingClientRect();
    const x=((e.clientX-r.left)/r.width-0.5)*16;
    const y=-((e.clientY-r.top)/r.height-0.5)*16;
    ref.current!.style.transform=`perspective(600px) rotateX(${y}deg) rotateY(${x}deg) scale(1.02)`;
    const shine=ref.current!.querySelector<HTMLElement>(".shine");
    if(shine){
      shine.style.background=`radial-gradient(circle at ${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%,rgba(212,168,67,0.18) 0%,transparent 65%)`;
    }
  };
  const handleLeave=()=>{
    ref.current!.style.transform="";
    const shine=ref.current!.querySelector<HTMLElement>(".shine");
    if(shine)shine.style.background="none";
  };
  return(
    <div ref={ref} onMouseMove={handleMove} onMouseLeave={handleLeave}
      style={{
        transition:"transform 0.15s ease",
        transformStyle:"preserve-3d",
        position:"relative",
        animationDelay:`${delay}ms`
      }}>
      <div className="shine" style={{position:"absolute",inset:0,zIndex:10,pointerEvents:"none",borderRadius:"inherit"}}/>
      {children}
    </div>
  );
}

function DataOrb({inView}:{inView:boolean}){
  const visitors = useCounter(55,2200,inView);
  const sqft = useCounter(3,2000,inView);
  const tenants = useCounter(450,2400,inView);

  return(
    <div style={{position:"relative",width:320,height:320,flexShrink:0}} className="mx-auto lg:mx-0">
      {/* Outer ring */}
      <div className="spin-slow" style={{
        position:"absolute",inset:-20,
        border:"1px solid rgba(212,168,67,0.12)",borderRadius:"50%",
        borderTopColor:"rgba(212,168,67,0.5)",borderRightColor:"rgba(212,168,67,0.3)"
      }}/>
      {/* Mid ring */}
      <div className="spin-reverse" style={{
        position:"absolute",inset:0,
        border:"1px dashed rgba(212,168,67,0.08)",borderRadius:"50%",
        borderTopColor:"rgba(74,240,255,0.2)"
      }}/>
      {/* Glow orb */}
      <div className="data-orb" style={{
        position:"absolute",inset:30,borderRadius:"50%",
        background:"radial-gradient(circle at 40% 35%, rgba(240,200,80,0.15) 0%, rgba(212,168,67,0.06) 50%, transparent 100%)",
        border:"1px solid rgba(212,168,67,0.18)",
      }}/>
      {/* Center content */}
      <div style={{
        position:"absolute",inset:0,display:"flex",flexDirection:"column",
        alignItems:"center",justifyContent:"center",gap:4
      }}>
        <div className="font-display" style={{
          fontSize:"3.5rem",fontWeight:700,lineHeight:1,
          background:"linear-gradient(135deg,#f0c850,#d4a843)",
          WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"
        }}>{visitors}M</div>
        <div className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.6)",letterSpacing:"0.25em",textTransform:"uppercase"}}>Annual Visitors</div>
      </div>
      {/* Satellite stats */}
      {[
        {label:"Sq Ft",val:`${sqft}M`,angle:45},
        {label:"Tenants",val:`${tenants}+`,angle:225},
        {label:"Investment",val:"$5B",angle:315},
      ].map(s=>{
        const rad=(s.angle-90)*Math.PI/180;
        const r=150;
        const x=Math.cos(rad)*r+160;
        const y=Math.sin(rad)*r+160;
        return(
          <div key={s.label} style={{
            position:"absolute",left:x,top:y,transform:"translate(-50%,-50%)",
            background:"rgba(7,7,26,0.9)",
            border:"1px solid rgba(212,168,67,0.2)",
            padding:"8px 14px",textAlign:"center",
            backdropFilter:"blur(10px)"
          }}>
            <div className="font-display" style={{fontSize:"1rem",fontWeight:600,color:"#d4a843"}}>{s.val}</div>
            <div className="font-mono" style={{fontSize:"0.5rem",color:"rgba(168,160,154,0.5)",letterSpacing:"0.2em",textTransform:"uppercase"}}>{s.label}</div>
          </div>
        );
      })}
    </div>
  );
}

export default function WhySection(){
  const{ref,v}=useInView(0.1);

  const cards=[
    {n:"01",title:"20 Million People",body:"Live within 25 miles of American Dream. The tri-state area's highest concentration of affluent consumers — all within reach of one destination."},
    {n:"02",title:"4–6 Hour Dwell",body:"Visitors don't come to browse. They come for a full day. Attractions extend time on property — and time on property means spend."},
    {n:"03",title:"Weather-Proof",body:"365 days of consistent foot traffic. Fully climate-controlled. No snow days. No heat waves. No excuses for a slow quarter."},
    {n:"04",title:"Global Media Reach",body:"300+ international press features in 2024. American Dream is a content platform. Your brand inside it is part the story."},
  ];

  return(
    <section id="why" ref={ref} style={{
      position:"relative",zIndex:10,
      padding:"120px 6vw",
      background:"linear-gradient(to bottom,#00000a,#03030f)"
    }}>
      <div className="grid-bg" style={{position:"absolute",inset:0,opacity:0.5,zIndex:0}}/>

      <div style={{position:"relative",zIndex:1}}>
        <div className="section-label mb-6" style={{
          opacity:v?1:0,transform:v?"none":"translateY(16px)",
          transition:"all 0.8s cubic-bezier(0.16,1,0.3,1)"
        }}>01 — Why American Dream</div>

        <h2 className="font-display reveal-up" style={{
          fontSize:"clamp(2.5rem,5vw,4.5rem)",fontWeight:600,
          letterSpacing:"-0.025em",lineHeight:1.05,
          maxWidth:700,marginBottom:80,
          opacity:v?1:0,transform:v?"none":"translateY(40px)",
          transition:"all 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s"
        }}>
          The most ambitious destination<br/>
          <em style={{
            fontStyle:"normal",
            background:"linear-gradient(135deg,#f0c850,#d4a843,#7a5e20)",
            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"
          }}>ever built on American soil.</em>
        </h2>

        {/* Orb + diff grid */}
        <div style={{display:"flex",flexDirection:"column",gap:80}}>
          <div style={{display:"flex",flexWrap:"wrap",gap:60,alignItems:"center",justifyContent:"space-between"}}>
            <DataOrb inView={v}/>
            <div style={{flex:"1 1 300px",display:"flex",flexDirection:"column",gap:16}}>
              {[
                {label:"15 min",place:"Manhattan",note:"via NJ Transit direct"},
                {label:"5 min",place:"MetLife Stadium",note:"America's largest venue"},
                {label:"20 min",place:"Newark Airport (EWR)",note:"Global gateway"},
                {label:"25 mi",place:"20 million residents",note:"Affluent consumer catchment"},
              ].map((r,i)=>(
                <div key={r.place} style={{
                  display:"flex",alignItems:"center",gap:20,
                  padding:"16px 0",
                  borderBottom:"1px solid rgba(255,255,255,0.04)",
                  opacity:v?1:0,
                  transform:v?"none":"translateX(-20px)",
                  transition:`all 0.7s cubic-bezier(0.16,1,0.3,1) ${0.2+i*0.1}s`
                }}>
                  <div className="font-display" style={{
                    fontSize:"1.6rem",fontWeight:600,
                    color:"#d4a843",width:80,flexShrink:0
                  }}>{r.label}</div>
                  <div>
                    <div style={{color:"#f2ede4",fontSize:"0.9rem",fontWeight:500}}>{r.place}</div>
                    <div className="font-mono" style={{fontSize:"0.58rem",color:"rgba(168,160,154,0.4)",letterSpacing:"0.15em",textTransform:"uppercase",marginTop:2}}>{r.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4 tilt cards */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:2}}>
            {cards.map((c,i)=>(
              <TiltCard key={c.n} delay={i*80}>
                <div style={{
                  padding:"32px 28px",
                  background:"rgba(7,7,26,0.8)",
                  border:"1px solid rgba(212,168,67,0.08)",
                  height:"100%",
                  opacity:v?1:0,transform:v?"none":"translateY(30px)",
                  transition:`all 0.8s cubic-bezier(0.16,1,0.3,1) ${0.4+i*0.1}s`
                }}>
                  <div className="font-mono" style={{fontSize:"0.55rem",color:"rgba(212,168,67,0.3)",letterSpacing:"0.25em",textTransform:"uppercase",marginBottom:16}}>{c.n}</div>
                  <h3 className="font-display" style={{fontSize:"1.4rem",fontWeight:600,color:"#d4a843",marginBottom:12,letterSpacing:"-0.01em"}}>{c.title}</h3>
                  <p style={{color:"rgba(168,160,154,0.75)",fontSize:"0.85rem",lineHeight:1.65}}>{c.body}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
