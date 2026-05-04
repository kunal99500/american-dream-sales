"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

/* ── WebGL particle system ──────────────────────── */
function initParticles(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl");
  if (!gl) return null;

  const vs = `
    attribute vec2 a_pos;
    attribute float a_size;
    attribute float a_alpha;
    uniform vec2 u_res;
    uniform vec2 u_mouse;
    varying float v_alpha;
    void main() {
      vec2 m = u_mouse / u_res * 2.0 - 1.0;
      m.y *= -1.0;
      vec2 diff = a_pos - m;
      float dist = length(diff);
      vec2 displaced = a_pos + (dist < 0.3 ? normalize(diff) * (0.3 - dist) * 0.08 : vec2(0.0));
      gl_Position = vec4(displaced, 0.0, 1.0);
      gl_PointSize = a_size * (1.0 + (dist < 0.3 ? (0.3 - dist) * 2.0 : 0.0));
      v_alpha = a_alpha;
    }
  `;
  const fs = `
    precision mediump float;
    varying float v_alpha;
    void main() {
      vec2 c = gl_PointCoord - 0.5;
      float d = length(c);
      if (d > 0.5) discard;
      float soft = 1.0 - smoothstep(0.2, 0.5, d);
      gl_FragColor = vec4(0.83, 0.66, 0.26, v_alpha * soft);
    }
  `;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src); gl.compileShader(s); return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const N = 1800;
  const pos = new Float32Array(N * 2);
  const vel = new Float32Array(N * 2);
  const sizes = new Float32Array(N);
  const alphas = new Float32Array(N);
  const phases = new Float32Array(N);

  for (let i = 0; i < N; i++) {
    pos[i*2]   = (Math.random() - 0.5) * 2;
    pos[i*2+1] = (Math.random() - 0.5) * 2;
    vel[i*2]   = (Math.random() - 0.5) * 0.0003;
    vel[i*2+1] = (Math.random() - 0.5) * 0.0003;
    sizes[i]   = Math.random() * 2.5 + 0.5;
    alphas[i]  = Math.random() * 0.6 + 0.1;
    phases[i]  = Math.random() * Math.PI * 2;
  }

  const posBuf  = gl.createBuffer()!;
  const sizeBuf = gl.createBuffer()!;
  const alphaBuf = gl.createBuffer()!;

  const aPos   = gl.getAttribLocation(prog, "a_pos");
  const aSize  = gl.getAttribLocation(prog, "a_size");
  const aAlpha = gl.getAttribLocation(prog, "a_alpha");
  const uRes   = gl.getUniformLocation(prog, "u_res");
  const uMouse = gl.getUniformLocation(prog, "u_mouse");

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

  let mouse = { x: 0.5, y: 0.5 };
  let t = 0;
  let raf: number;

  const draw = () => {
    t += 0.008;
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0.04, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    for (let i = 0; i < N; i++) {
      pos[i*2]   += vel[i*2];
      pos[i*2+1] += vel[i*2+1];
      if (pos[i*2] > 1.1) pos[i*2] = -1.1;
      if (pos[i*2] < -1.1) pos[i*2] = 1.1;
      if (pos[i*2+1] > 1.1) pos[i*2+1] = -1.1;
      if (pos[i*2+1] < -1.1) pos[i*2+1] = 1.1;
      alphas[i] = (0.08 + Math.abs(Math.sin(t + phases[i])) * 0.45);
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, pos, gl.DYNAMIC_DRAW);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(aPos);

    gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuf);
    gl.bufferData(gl.ARRAY_BUFFER, sizes, gl.STATIC_DRAW);
    gl.vertexAttribPointer(aSize, 1, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(aSize);

    gl.bindBuffer(gl.ARRAY_BUFFER, alphaBuf);
    gl.bufferData(gl.ARRAY_BUFFER, alphas, gl.DYNAMIC_DRAW);
    gl.vertexAttribPointer(aAlpha, 1, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(aAlpha);

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uMouse, mouse.x * canvas.width, mouse.y * canvas.height);
    gl.drawArrays(gl.POINTS, 0, N);
    raf = requestAnimationFrame(draw);
  };

  const onMove = (e: MouseEvent) => {
    mouse.x = e.clientX / window.innerWidth;
    mouse.y = e.clientY / window.innerHeight;
  };
  window.addEventListener("mousemove", onMove);
  draw();

  return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", onMove); };
}

/* ── Split text ─────────────────────────────────── */
function SplitText({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const chars = ref.current?.querySelectorAll<HTMLElement>(".char");
    chars?.forEach((c, i) => {
      setTimeout(() => c.classList.add("revealed"), delay + i * 40);
    });
  }, [delay]);

  return (
    <span ref={ref} className={className} style={{ perspective: "500px" }}>
      {text.split("").map((ch, i) => (
        <span key={i} className="char" style={{ transitionDelay: `${i * 0.04}s` }}>
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

/* ── Magnetic button ────────────────────────────── */
function MagBtn({ children, className, onClick, variant = "primary" }: {
  children: React.ReactNode; className?: string;
  onClick?: () => void; variant?: "primary" | "ghost";
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = ref.current!.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width/2) * 0.2;
    const y = (e.clientY - r.top - r.height/2) * 0.2;
    ref.current!.style.transform = `translate(${x}px,${y}px)`;
  };
  const handleLeave = () => { ref.current!.style.transform = ""; };

  return (
    <button
      ref={ref} onClick={onClick}
      onMouseMove={handleMove} onMouseLeave={handleLeave}
      className={`mag-btn mag-btn-${variant} ${className || ""}`}
      style={{ transition: "transform 0.4s cubic-bezier(0.23,1,0.32,1)" }}
    >
      {children}
    </button>
  );
}

/* ── Scroll indicator ───────────────────────────── */
function ScrollCaret() {
  return (
    <div className="caret-anim flex flex-col items-center gap-2">
      <span className="font-mono text-[9px] text-[rgba(212,168,67,0.4)] tracking-[0.3em] uppercase">Scroll</span>
      <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
        <rect x="6" y="0" width="4" height="14" rx="2" fill="rgba(212,168,67,0.25)"/>
        <rect x="6" y="4" width="4" height="4" rx="2" fill="rgba(212,168,67,0.8)"/>
        <path d="M4 18 L8 23 L12 18" stroke="rgba(212,168,67,0.4)" strokeWidth="1.5" fill="none"/>
      </svg>
    </div>
  );
}

/* ── Main Hero ──────────────────────────────────── */
export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const cleanup = canvasRef.current ? initParticles(canvasRef.current) : null;
    const t = setTimeout(() => setReady(true), 100);
    return () => { cleanup?.(); clearTimeout(t); };
  }, []);

  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* YouTube cinematic background */}
      <div style={{
        position:"fixed",inset:0,zIndex:0,pointerEvents:"none",
        overflow:"hidden",
      }}>
        <iframe
          src="https://www.youtube.com/embed/Q6ZOCP7WLMA?autoplay=1&mute=1&loop=1&playlist=Q6ZOCP7WLMA&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&disablekb=1&fs=0&vq=hd1080"
          allow="autoplay; encrypted-media"
          style={{
            position:"absolute",
            top:"50%",left:"50%",
            transform:"translate(-50%,-50%)",
            width:"177.78vh",height:"100vh",
            minWidth:"100vw",minHeight:"56.25vw",
            border:"none",
            filter:"brightness(0.35) saturate(0.7)",
            pointerEvents:"none"
          }}
          title="American Dream background"
        />
      </div>

      <canvas ref={canvasRef} style={{
        position:"fixed",inset:0,zIndex:2,pointerEvents:"none",width:"100%",height:"100%"
      }}/>

      <section id="hero" className="hero-section" style={{ zIndex: 10 }}>

        {/* Radial gradient vignette */}
        <div style={{
          position:"absolute",inset:0,
          background:"radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, rgba(0,0,10,0.7) 100%)",
          pointerEvents:"none",zIndex:2
        }}/>

        {/* Bottom fade */}
        <div style={{
          position:"absolute",bottom:0,left:0,right:0,height:"50%",
          background:"linear-gradient(to top, rgba(0,0,10,1) 0%, transparent 100%)",
          pointerEvents:"none",zIndex:2
        }}/>

        {/* Side rule — left */}
        <div style={{
          position:"absolute",left:"5vw",top:"50%",transform:"translateY(-50%)",
          zIndex:20,display:"flex",flexDirection:"column",alignItems:"center",gap:12,
        }} className="hidden lg:flex">
          <div style={{width:1,height:60,background:"linear-gradient(to bottom,transparent,rgba(212,168,67,0.5))"}}/>
          <span className="font-mono text-[9px] text-[rgba(212,168,67,0.5)] tracking-[0.3em] uppercase"
            style={{writingMode:"vertical-rl"}}>East Rutherford · New Jersey</span>
          <div style={{width:1,height:60,background:"linear-gradient(to top,transparent,rgba(212,168,67,0.5))"}}/>
        </div>

        {/* ── Content ── */}
        <div style={{ position:"relative",zIndex:20 }}>

          {/* Eyebrow */}
          <div className="section-label mb-6" style={{
            opacity: ready ? 1 : 0,
            transform: ready ? "none" : "translateY(10px)",
            transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s"
          }}>
            America&apos;s Largest Entertainment + Retail Destination
          </div>

          {/* Giant headline — AMERICAN */}
          <div style={{ overflow:"hidden", lineHeight:0.9 }}>
            <div className="font-display" style={{
              fontSize:"clamp(4rem,12vw,11rem)",
              fontWeight:600,
              letterSpacing:"-0.03em",
              color:"#f2ede4",
              lineHeight:0.9
            }}>
              {ready && <SplitText text="AMERICAN" delay={300} />}
            </div>
          </div>

          {/* DREAM — gold glitch */}
          <div style={{ overflow:"hidden", lineHeight:0.9, marginBottom:"0.2em" }}>
            <div className="font-display glitch-wrap" data-text="DREAM" style={{
              fontSize:"clamp(4rem,12vw,11rem)",
              fontWeight:600,
              letterSpacing:"-0.03em",
              lineHeight:0.9,
              background:"linear-gradient(135deg,#f0c850 0%,#d4a843 45%,#7a5e20 100%)",
              WebkitBackgroundClip:"text",
              WebkitTextFillColor:"transparent",
              backgroundClip:"text",
              opacity: ready ? 1 : 0,
              transform: ready ? "none" : "translateY(60px)",
              transition:"all 1.1s cubic-bezier(0.16,1,0.3,1) 0.7s"
            }}>
              DREAM
            </div>
          </div>

          {/* Tagline + CTAs in a row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-8">
            <div style={{
              opacity: ready ? 1 : 0,
              transform: ready ? "none" : "translateY(20px)",
              transition:"all 0.9s cubic-bezier(0.16,1,0.3,1) 1s"
            }}>
              <p style={{
                color:"rgba(168,160,154,0.85)",
                fontSize:"1rem",fontWeight:300,
                maxWidth:380,lineHeight:1.65,marginBottom:"2rem"
              }}>
                3 million sq ft of retail, dining, and world-class entertainment
                — 15 minutes from Manhattan. Where brands become icons.
              </p>
              <div style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
                <MagBtn onClick={() => goTo("contact")}>
                  <span>Start a Conversation</span>
                  <ArrowRight size={14}/>
                </MagBtn>
                <MagBtn variant="ghost" onClick={() => goTo("why")}>
                  <span>Explore the Property</span>
                </MagBtn>
              </div>
            </div>

            {/* Live stats cluster */}
            <div style={{
              opacity: ready ? 1 : 0,
              transition: "opacity 0.8s ease 1.4s"
            }}>
              <div style={{
                display:"grid",gridTemplateColumns:"1fr 1fr",
                gap:2,
                background:"rgba(212,168,67,0.06)",
                border:"1px solid rgba(212,168,67,0.12)",
                backdropFilter:"blur(20px)"
              }}>
                {[
                  {v:"55M+",l:"Annual Visitors"},
                  {v:"3M",l:"Sq Ft"},
                  {v:"#1",l:"US Attraction"},
                  {v:"$5B+",l:"Total Investment"},
                ].map(s=>(
                  <div key={s.l} style={{
                    padding:"18px 22px",
                    borderRight:"1px solid rgba(212,168,67,0.06)",
                    borderBottom:"1px solid rgba(212,168,67,0.06)"
                  }}>
                    <div className="font-display" style={{
                      fontSize:"1.8rem",fontWeight:600,
                      background:"linear-gradient(135deg,#f0c850,#d4a843)",
                      WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"
                    }}>{s.v}</div>
                    <div className="font-mono" style={{fontSize:"0.58rem",color:"rgba(168,160,154,0.6)",letterSpacing:"0.2em",textTransform:"uppercase",marginTop:3}}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll caret */}
        <div style={{
          position:"absolute",bottom:32,left:"50%",transform:"translateX(-50%)",
          zIndex:20,opacity: ready ? 1 : 0,
          transition:"opacity 1s ease 2s"
        }}>
          <button onClick={() => goTo("why")} style={{background:"none",border:"none",cursor:"none"}}>
            <ScrollCaret/>
          </button>
        </div>

        {/* Corner coords */}
        <div style={{
          position:"absolute",bottom:32,right:"6vw",
          zIndex:20,textAlign:"right",
          opacity: ready ? 1 : 0,
          transition:"opacity 0.8s ease 1.8s"
        }}>
          <div className="font-mono" style={{fontSize:"0.58rem",color:"rgba(212,168,67,0.35)",letterSpacing:"0.15em"}}>
            40.8137° N, 74.0775° W
          </div>
          <div className="font-mono" style={{fontSize:"0.58rem",color:"rgba(168,160,154,0.2)",letterSpacing:"0.1em",marginTop:2}}>
            AMERICAN DREAM · EST. 2019
          </div>
        </div>
      </section>
    </>
  );
}
