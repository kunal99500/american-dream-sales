"use client";
import { useEffect, useRef, useState } from "react";

export default function Loader({ onDone }: { onDone: () => void }) {
  const fillRef = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let current = 0;
    const steps = [
      { target: 35, speed: 18 },
      { target: 68, speed: 12 },
      { target: 88, speed: 20 },
      { target: 100, speed: 8 },
    ];
    let stepIdx = 0;
    const tick = () => {
      const step = steps[stepIdx];
      if (!step) return;
      current += (step.target - current) * 0.06;
      if (current >= step.target - 0.5) {
        current = step.target;
        stepIdx++;
      }
      setPct(Math.round(current));
      if (fillRef.current) fillRef.current.style.width = current + "%";
      if (current < 100) setTimeout(tick, step.speed);
      else setTimeout(() => {
        setHidden(true);
        setTimeout(onDone, 800);
      }, 300);
    };
    setTimeout(tick, 400);
  }, [onDone]);

  return (
    <div id="loader" className={hidden ? "hidden" : ""} style={{ background: "#00000a" }}>
      <div style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:24 }}>
        <div style={{ overflow:"hidden" }}>
          <div className="font-display" style={{
            fontSize:"clamp(2rem,6vw,4rem)",
            fontWeight:600,letterSpacing:"-0.02em",
            background:"linear-gradient(135deg,#f0c850,#d4a843,#7a5e20)",
            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",
          }}>
            AMERICAN DREAM
          </div>
        </div>
        <div style={{
          width:180,height:1,
          background:"rgba(212,168,67,0.1)",
          position:"relative",overflow:"hidden"
        }}>
          <div ref={fillRef} style={{
            height:"100%",width:"0%",
            background:"linear-gradient(90deg,#7a5e20,#f0c850)",
            transition:"width 0.05s linear"
          }}/>
        </div>
        <div className="font-mono" style={{
          fontSize:"0.6rem",color:"rgba(212,168,67,0.4)",
          letterSpacing:"0.25em",textTransform:"uppercase"
        }}>
          {pct}% — Loading Experience
        </div>
      </div>
    </div>
  );
}
