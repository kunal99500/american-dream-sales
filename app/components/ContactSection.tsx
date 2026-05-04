"use client";
import { useRef, useEffect, useState } from "react";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { useBreakpoint } from "./useBreakpoint";

function useInView(t=0.1){const ref=useRef<HTMLDivElement>(null);const[v,s]=useState(false);useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)s(true)},{threshold:t});if(ref.current)o.observe(ref.current);return()=>o.disconnect();},[t]);return{ref,v};}

const interests=["Retail Leasing","Luxury Wing","Pop-Up / Experiential","F&B Concept","Event Booking","Brand Sponsorship","Press / Media","Other"];

export default function ContactSection(){
  const{ref,v}=useInView(0.08);
  const[form,setForm]=useState({name:"",company:"",email:"",interest:"",message:""});
  const[sent,setSent]=useState(false);
  const { isMobile, isTablet } = useBreakpoint();

  const inp=(field:keyof typeof form)=>({
    value:form[field],
    onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>setForm(p=>({...p,[field]:e.target.value})),
    style:{
      width:"100%",background:"transparent",border:"none",
      borderBottom:"1px solid rgba(212,168,67,0.15)",
      padding:"12px 0",color:"#f2ede4",fontSize:"0.88rem",
      outline:"none",fontFamily:"inherit",
      transition:"border-color 0.3s"
    } as React.CSSProperties,
    onFocus:(e:React.FocusEvent<HTMLInputElement|HTMLTextAreaElement>)=>{e.currentTarget.style.borderBottomColor="rgba(212,168,67,0.7)"},
    onBlur:(e:React.FocusEvent<HTMLInputElement|HTMLTextAreaElement>)=>{e.currentTarget.style.borderBottomColor="rgba(212,168,67,0.15)"}
  });

  return(
    <section id="contact" ref={ref} style={{
      position:"relative",zIndex:10,padding:"120px 6vw 80px",
      background:"linear-gradient(to bottom,#00000a,#03030f)"
    }}>
      <div style={{
        position:"absolute",left:0,top:"50%",transform:"translateY(-50%)",
        width:"60vw",height:"60vh",
        background:"radial-gradient(ellipse at 0% 50%,rgba(212,168,67,0.04) 0%,transparent 70%)",
        pointerEvents:"none"
      }}/>
      <div style={{position:"relative"}}>
        <div style={{textAlign:"center",marginBottom:80}}>
          <div className="section-label mb-6" style={{
            justifyContent:"center",opacity:v?1:0,
            transform:v?"none":"translateY(12px)",transition:"all 0.7s ease"
          }}>
            <span style={{width:40,height:1,background:"linear-gradient(90deg,transparent,#d4a843)",display:"inline-block",marginRight:12}}/>
            08 — Connect
            <span style={{width:40,height:1,background:"linear-gradient(90deg,#d4a843,transparent)",display:"inline-block",marginLeft:12}}/>
          </div>
          <h2 className="font-display" style={{
            fontSize:"clamp(2.5rem,5vw,4.5rem)",fontWeight:600,letterSpacing:"-0.025em",lineHeight:1.05,
            marginBottom:20,opacity:v?1:0,transform:v?"none":"translateY(30px)",transition:"all 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s"
          }}>
            Your next chapter<br/>
            <span style={{background:"linear-gradient(135deg,#f0c850,#d4a843)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>starts here.</span>
          </h2>
          <p style={{color:"rgba(168,160,154,0.7)",maxWidth:480,margin:"0 auto",lineHeight:1.65,opacity:v?1:0,transition:"opacity 0.9s ease 0.2s"}}>
            Our commercial team responds within 24 hours. Whether it's a flagship lease, a sponsorship, or a one-time event — this is where it begins.
          </p>
        </div>

        <div style={{display:"grid",gridTemplateColumns: isTablet ? "1fr" : "1fr 1.4fr",gap: isTablet ? 48 : 80,maxWidth:960,margin:"0 auto"}}>
          {/* Left */}
          <div style={{opacity:v?1:0,transform:v?"none":"translateX(-20px)",transition:"all 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s"}}>
            <h3 className="font-display" style={{fontSize:"1.4rem",fontWeight:600,letterSpacing:"-0.01em",marginBottom:24}}>Our Commercial Team</h3>
            <div style={{display:"flex",flexDirection:"column",gap:14,marginBottom:36}}>
              {[[Mail,"leasing@americandream.com"],[Phone,"+1 (201) 559-3000"]].map(([Icon,val],i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:12}}>
                  {/* @ts-ignore */}
                  <Icon size={13} color="#d4a843"/>
                  <span style={{color:"rgba(168,160,154,0.7)",fontSize:"0.85rem"}}>{val as string}</span>
                </div>
              ))}
            </div>
            <div style={{padding:"24px",border:"1px solid rgba(212,168,67,0.1)",marginBottom:28}}>
              <span className="font-mono" style={{fontSize:"0.55rem",color:"#d4a843",letterSpacing:"0.2em",textTransform:"uppercase",display:"block",marginBottom:8}}>Response Commitment</span>
              <div className="font-display" style={{fontSize:"2.4rem",fontWeight:600,color:"#f2ede4",lineHeight:1,marginBottom:6}}>24 Hours</div>
              <p style={{color:"rgba(168,160,154,0.5)",fontSize:"0.78rem",lineHeight:1.5}}>Personal response from a senior commercial team member. Every inquiry, every time.</p>
            </div>
            <div>
              <div className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.3)",letterSpacing:"0.2em",textTransform:"uppercase",marginBottom:12}}>Available Now</div>
              {["2 flagship anchor positions (50K+ sq ft)","Luxury wing — 3 units","The Moxy — 4 F&B concepts","Pop-up corridor — rolling","Presenting sponsor (exclusive category)"].map(o=>(
                <div key={o} style={{display:"flex",alignItems:"center",gap:8,padding:"7px 0",borderBottom:"1px solid rgba(255,255,255,0.03)"}}>
                  <div style={{width:3,height:3,borderRadius:"50%",background:"#d4a843",flexShrink:0}}/>
                  <span style={{color:"rgba(168,160,154,0.6)",fontSize:"0.78rem"}}>{o}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div style={{opacity:v?1:0,transform:v?"none":"translateX(20px)",transition:"all 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s"}}>
            {sent?(
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",gap:20,textAlign:"center",padding:"60px 0"}}>
                <div style={{width:60,height:60,border:"1px solid #d4a843",display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <span style={{color:"#d4a843",fontSize:"1.5rem"}}>✓</span>
                </div>
                <h3 className="font-display" style={{fontSize:"2rem",color:"#f2ede4"}}>Message Received.</h3>
                <p style={{color:"rgba(168,160,154,0.6)",fontSize:"0.85rem",maxWidth:300,lineHeight:1.6}}>A senior member of our commercial team will be in touch within 24 hours.</p>
              </div>
            ):(
              <form onSubmit={(e)=>{e.preventDefault();setSent(true);}} style={{display:"flex",flexDirection:"column",gap:28}}>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24}}>
                  <div>
                    <label className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.35)",letterSpacing:"0.2em",textTransform:"uppercase",display:"block",marginBottom:8}}>Name</label>
                    <input required placeholder="Your name" {...inp("name")}/>
                  </div>
                  <div>
                    <label className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.35)",letterSpacing:"0.2em",textTransform:"uppercase",display:"block",marginBottom:8}}>Company</label>
                    <input required placeholder="Brand / Agency" {...inp("company")}/>
                  </div>
                </div>
                <div>
                  <label className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.35)",letterSpacing:"0.2em",textTransform:"uppercase",display:"block",marginBottom:8}}>Email</label>
                  <input required type="email" placeholder="your@email.com" {...inp("email")}/>
                </div>
                <div>
                  <label className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.35)",letterSpacing:"0.2em",textTransform:"uppercase",display:"block",marginBottom:12}}>Interest</label>
                  <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                    {interests.map(int=>(
                      <button key={int} type="button"
                        onClick={()=>setForm(p=>({...p,interest:int}))}
                        style={{
                          padding:"6px 14px",fontSize:"0.65rem",fontFamily:"Syne Mono,monospace",
                          letterSpacing:"0.1em",cursor:"none",
                          border:`1px solid ${form.interest===int?"rgba(212,168,67,0.7)":"rgba(255,255,255,0.06)"}`,
                          background: form.interest===int ? "rgba(212,168,67,0.1)" : "transparent",
                          color: form.interest===int ? "#d4a843" : "rgba(168,160,154,0.5)",
                          transition:"all 0.25s"
                        }}>{int}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.35)",letterSpacing:"0.2em",textTransform:"uppercase",display:"block",marginBottom:8}}>Message</label>
                  <textarea rows={4} placeholder="Tell us about your vision..." style={{
                    ...(inp("message") as any).style,resize:"none",lineHeight:1.6
                  }} value={form.message}
                    onChange={e=>setForm(p=>({...p,message:e.target.value}))}
                    onFocus={e=>{e.currentTarget.style.borderBottomColor="rgba(212,168,67,0.7)"}}
                    onBlur={e=>{e.currentTarget.style.borderBottomColor="rgba(212,168,67,0.15)"}}
                  />
                </div>
                <button type="submit" className="mag-btn mag-btn-primary" style={{marginTop:8}}>
                  <span>Send Inquiry</span><ArrowRight size={13}/>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
