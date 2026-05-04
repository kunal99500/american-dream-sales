"use client";
import { useState, useRef, useEffect } from "react";
import { X, ArrowRight, ChevronRight } from "lucide-react";

function useInView(t = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [v, s] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) s(true); }, { threshold: t });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, [t]);
  return { ref, v };
}

const venues = [
  {
    id: "performance",
    name: "The Performance Stage",
    tag: "Live Events · Concerts · Press",
    capacity: "4,000",
    sqft: "22,000",
    ceiling: "60 ft",
    color: "#d4a843",
    glyph: "♪",
    headline: "Where moments become memories.",
    description: "A purpose-built live event venue inside the world's most visited retail destination. The Performance Stage combines broadcast-ready infrastructure with an unmatched audience delivery machine — 55 million annual visitors, pre-qualified and on-property.",
    specs: [
      { label: "Main Floor Capacity", value: "4,000" },
      { label: "Stage Dimensions", value: "80 × 40 ft" },
      { label: "Ceiling Height", value: "60 ft clear" },
      { label: "Rigging Points", value: "200+ certified" },
      { label: "Power", value: "3-phase 800A" },
      { label: "Broadcast", value: "Full HD + streaming" },
      { label: "VIP Suites", value: "8 private suites" },
      { label: "Load-In Bays", value: "4 full-truck bays" },
    ],
    useCases: ["Concerts & Touring Artists", "Award Shows & Red Carpets", "Product Launch Spectaculars", "Brand Experience Events", "Esports Tournaments", "Fashion Week Runway"],
    ctaLabel: "Book the Stage",
  },
  {
    id: "expo",
    name: "Exposition Center",
    tag: "Conventions · Corporate · Trade",
    capacity: "12,000",
    sqft: "130,000",
    ceiling: "40 ft",
    color: "#4af0ff",
    glyph: "⬡",
    headline: "Scale without compromise.",
    description: "130,000 sq ft of column-free, fully divisible convention and exposition space — the largest available in the New York metro area outside of the Javits Center, with one massive advantage: 55 million people already come here every year.",
    specs: [
      { label: "Total Footprint", value: "130,000 sq ft" },
      { label: "Divisible Zones", value: "12 configurable" },
      { label: "Ceiling Height", value: "40 ft clear" },
      { label: "Power Grid", value: "Campus-wide 5MW" },
      { label: "Loading Docks", value: "12 grade-level" },
      { label: "Wi-Fi Density", value: "Event-grade mesh" },
      { label: "Catering", value: "On-site + exclusive" },
      { label: "Breakout Rooms", value: "30 configurable" },
    ],
    useCases: ["Trade Shows & Expos", "Corporate Conventions", "Press & Media Events", "Auto & Tech Unveilings", "Fan Conventions (ComicCon etc.)", "Wedding & Galas"],
    ctaLabel: "Request Floor Plan",
  },
  {
    id: "ice",
    name: "Olympic Ice Rink",
    tag: "Sports · Events · Activations",
    capacity: "3,500",
    sqft: "17,000",
    ceiling: "35 ft",
    color: "#80c8f0",
    glyph: "◈",
    headline: "Command the ice. Own the moment.",
    description: "A full Olympic-size NHL-regulation rink — open 365 days a year, programmable for any event format. From professional hockey showcases to immersive brand activations on ice, this is a canvas unlike any other in American retail.",
    specs: [
      { label: "Rink Dimensions", value: "200 × 85 ft (NHL)" },
      { label: "Seating Capacity", value: "3,500 spectators" },
      { label: "Ice Surface", value: "Year-round, real ice" },
      { label: "Dasher Boards", value: "Full LED programmable" },
      { label: "Scoreboard", value: "4K center-hung" },
      { label: "Press Box", value: "Broadcast-ready" },
      { label: "Locker Rooms", value: "4 NHL-standard" },
      { label: "Event Mode", value: "Dry-floor convertible" },
    ],
    useCases: ["NHL Prospect Events", "Celebrity Hockey Games", "Brand Activation on Ice", "Holiday Experiences", "Figure Skating Showcases", "Corporate Bonding Events"],
    ctaLabel: "Check Availability",
  },
];

interface VenueModuleProps {
  open: boolean;
  onClose: () => void;
}

export default function VenueModule({ open, onClose }: VenueModuleProps) {
  const [active, setActive] = useState("performance");
  const curr = venues.find(v => v.id === active)!;
  const { ref, v } = useInView(0.05);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 200,
      background: "rgba(0,0,10,0.95)",
      backdropFilter: "blur(20px)",
      overflow: "auto",
      animation: "modalIn 0.4s cubic-bezier(0.16,1,0.3,1)"
    }}>
      <style>{`@keyframes modalIn{from{opacity:0;transform:scale(0.97)}to{opacity:1;transform:scale(1)}}`}</style>

      {/* Header */}
      <div style={{
        position: "sticky", top: 0, zIndex: 10,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px 6vw",
        background: "rgba(0,0,10,0.9)",
        borderBottom: "1px solid rgba(212,168,67,0.1)",
        backdropFilter: "blur(20px)"
      }}>
        <div>
          <span className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(212,168,67,0.5)", letterSpacing: "0.25em", textTransform: "uppercase", display: "block", marginBottom: 4 }}>Phase 2 Module</span>
          <span className="font-display" style={{ fontSize: "1.2rem", fontWeight: 600, color: "#f2ede4", letterSpacing: "-0.01em" }}>Venue Deep-Dive</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* Venue tabs */}
          <div style={{ display: "flex", gap: 2, background: "rgba(7,7,26,0.8)", border: "1px solid rgba(212,168,67,0.08)", padding: 3 }}>
            {venues.map(v => (
              <button key={v.id} onClick={() => setActive(v.id)}
                style={{
                  padding: "8px 18px", border: "none", cursor: "none",
                  background: active === v.id ? "rgba(212,168,67,0.12)" : "transparent",
                  color: active === v.id ? v.color : "rgba(168,160,154,0.5)",
                  fontSize: "0.65rem", fontFamily: "Syne Mono, monospace",
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  borderRight: `1px solid ${active === v.id ? v.color + "30" : "transparent"}`,
                  transition: "all 0.25s"
                }}>
                {v.tag.split(" · ")[0]}
              </button>
            ))}
          </div>
          <button onClick={onClose} style={{
            background: "none", border: "1px solid rgba(212,168,67,0.2)",
            color: "rgba(168,160,154,0.6)", cursor: "none", padding: "8px 10px",
            transition: "all 0.25s"
          }} onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "#d4a843"; (e.currentTarget as HTMLButtonElement).style.color = "#d4a843"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(212,168,67,0.2)"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(168,160,154,0.6)"; }}>
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div ref={ref} key={active} style={{
        padding: "60px 6vw 80px",
        animation: "fadeSlideIn 0.45s cubic-bezier(0.16,1,0.3,1)"
      }}>
        <style>{`@keyframes fadeSlideIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}`}</style>

        {/* Hero band */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 24, marginBottom: 60,
          padding: "48px",
          background: `linear-gradient(135deg, ${curr.color}08 0%, rgba(7,7,26,0.8) 100%)`,
          border: `1px solid ${curr.color}20`,
          position: "relative", overflow: "hidden"
        }}>
          {/* Giant glyph bg */}
          <div className="font-display" style={{
            position: "absolute", right: 40, top: "50%", transform: "translateY(-50%)",
            fontSize: "10rem", fontWeight: 700, color: `${curr.color}05`, lineHeight: 1,
            pointerEvents: "none", userSelect: "none"
          }}>{curr.glyph}</div>

          <div style={{ flex: 1, minWidth: 260 }}>
            <span className="font-mono" style={{ fontSize: "0.55rem", color: curr.color, letterSpacing: "0.25em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>{curr.tag}</span>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem,4vw,3.5rem)", fontWeight: 600, letterSpacing: "-0.025em", color: "#f2ede4", lineHeight: 1.05, marginBottom: 12 }}>{curr.name}</h2>
            <p className="font-display" style={{ fontSize: "1.1rem", fontStyle: "italic", color: curr.color, marginBottom: 20 }}>{curr.headline}</p>
            <p style={{ color: "rgba(168,160,154,0.75)", lineHeight: 1.7, maxWidth: 500, fontSize: "0.88rem" }}>{curr.description}</p>
          </div>

          {/* Key 3 stats */}
          <div style={{ display: "flex", gap: 2, flexShrink: 0 }}>
            {[
              { val: curr.capacity, lab: "Capacity" },
              { val: curr.sqft + " sq ft", lab: "Total Space" },
              { val: curr.ceiling, lab: "Ceiling" },
            ].map(s => (
              <div key={s.lab} style={{ padding: "20px 24px", background: "rgba(0,0,10,0.7)", border: `1px solid ${curr.color}15`, textAlign: "center" }}>
                <div className="font-display" style={{ fontSize: "1.8rem", fontWeight: 600, color: curr.color, lineHeight: 1 }}>{s.val}</div>
                <div className="font-mono" style={{ fontSize: "0.5rem", color: "rgba(168,160,154,0.4)", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 6 }}>{s.lab}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
          {/* Specs */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <span className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(168,160,154,0.3)", letterSpacing: "0.2em", textTransform: "uppercase" }}>Technical Specifications</span>
              <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${curr.color}20, transparent)` }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {curr.specs.map((s, i) => (
                <div key={s.label} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "14px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.04)",
                  opacity: v ? 1 : 0, transform: v ? "none" : "translateX(-12px)",
                  transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 0.05}s`
                }}>
                  <span style={{ color: "rgba(168,160,154,0.5)", fontSize: "0.82rem" }}>{s.label}</span>
                  <span className="font-mono" style={{ fontSize: "0.78rem", color: curr.color, letterSpacing: "0.05em" }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Use cases */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <span className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(168,160,154,0.3)", letterSpacing: "0.2em", textTransform: "uppercase" }}>Ideal Event Types</span>
              <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${curr.color}20, transparent)` }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
              {curr.useCases.map((u, i) => (
                <div key={u} style={{
                  padding: "16px 18px", background: "rgba(7,7,26,0.7)",
                  border: `1px solid ${curr.color}10`,
                  display: "flex", alignItems: "center", gap: 10,
                  opacity: v ? 1 : 0, transform: v ? "none" : "translateY(12px)",
                  transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 0.05}s`
                }}>
                  <ChevronRight size={10} color={curr.color} style={{ flexShrink: 0 }} />
                  <span style={{ color: "rgba(168,160,154,0.75)", fontSize: "0.78rem" }}>{u}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ marginTop: 32, display: "flex", gap: 12 }}>
              <button className="mag-btn mag-btn-primary"
                onClick={() => { onClose(); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 400); }}>
                <span>{curr.ctaLabel}</span><ArrowRight size={13} />
              </button>
              <button className="mag-btn mag-btn-ghost"><span>Download Spec Sheet</span></button>
            </div>
          </div>
        </div>

        {/* Floor plan placeholder */}
        <div style={{
          marginTop: 60, padding: "40px",
          background: "rgba(7,7,26,0.5)", border: `1px solid ${curr.color}12`,
          position: "relative", overflow: "hidden"
        }}>
          <div className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(168,160,154,0.3)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 24 }}>Interactive Floor Plan</div>

          {/* Simulated floor plan SVG */}
          <svg viewBox="0 0 800 300" style={{ width: "100%", maxHeight: 220 }}>
            <rect x="10" y="10" width="780" height="280" fill="none" stroke={`${curr.color}20`} strokeWidth="1" />
            {/* Grid */}
            {Array.from({ length: 20 }).map((_, i) => (
              <line key={`v${i}`} x1={10 + i * 39} y1="10" x2={10 + i * 39} y2="290" stroke={`${curr.color}08`} strokeWidth="0.5" />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={`h${i}`} x1="10" y1={10 + i * 35} x2="790" y2={10 + i * 35} stroke={`${curr.color}08`} strokeWidth="0.5" />
            ))}
            {/* Main space */}
            <rect x="80" y="40" width="560" height="200" fill={`${curr.color}06`} stroke={curr.color} strokeWidth="1" />
            <text x="360" y="148" textAnchor="middle" fill={curr.color} fontSize="10" fontFamily="Syne Mono, monospace" letterSpacing="3">MAIN {active === "performance" ? "FLOOR" : active === "expo" ? "HALL" : "ICE SURFACE"}</text>
            {/* Stage/zone indicators */}
            {active === "performance" && <rect x="240" y="40" width="240" height="60" fill={`${curr.color}12`} stroke={`${curr.color}40`} strokeWidth="1" />}
            {active === "performance" && <text x="360" y="75" textAnchor="middle" fill={`${curr.color}80`} fontSize="8" fontFamily="Syne Mono, monospace">STAGE</text>}
            {/* Entry points */}
            <rect x="10" y="120" width="20" height="40" fill={`${curr.color}20`} stroke={curr.color} strokeWidth="1" />
            <rect x="770" y="120" width="20" height="40" fill={`${curr.color}20`} stroke={curr.color} strokeWidth="1" />
            <text x="20" y="146" textAnchor="middle" fill={`${curr.color}60`} fontSize="6" fontFamily="Syne Mono, monospace">ENTRY</text>
            <text x="780" y="146" textAnchor="middle" fill={`${curr.color}60`} fontSize="6" fontFamily="Syne Mono, monospace">LOAD</text>
          </svg>

          <p style={{ color: "rgba(168,160,154,0.3)", fontSize: "0.72rem", marginTop: 12, textAlign: "center" }}>
            Schematic representation — full CAD floor plans available upon inquiry
          </p>
        </div>
      </div>
    </div>
  );
}
