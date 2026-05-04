"use client";
import { useState, useEffect } from "react";
import { X, ArrowRight, Check } from "lucide-react";

interface LeaseModuleProps {
  open: boolean;
  onClose: () => void;
}

const paths = [
  {
    id: "flagship",
    name: "Flagship Anchor",
    tagline: "The most visible real estate in American retail.",
    color: "#d4a843",
    sqft: "10,000 – 50,000 sq ft",
    term: "10–20 years",
    rent: "$80–$110 / sq ft NNN",
    available: 2,
    profile: "Global or national retailers seeking landmark tri-state presence with anchor-level foot traffic and media exposure.",
    requirements: ["Minimum 10,000 sq ft commitment", "Proven retail operational experience", "Brand alignment with property positioning", "Capital for premium build-out"],
    benefits: ["Prime ground-floor atrium frontage", "Double-height ceiling up to 40 ft", "Priority placement in all marketing", "Co-tenancy with Hermès, Saks, LVMH", "Dedicated freight access", "Custom façade integration"],
    process: ["Initial inquiry & NDA", "Brand presentation to leasing committee", "LOI execution (30 days)", "Lease negotiation (60–90 days)", "Design review & permit submission", "Build-out commencement"],
  },
  {
    id: "luxury",
    name: "Luxury Wing",
    tagline: "Where the world's most prestigious houses feel at home.",
    color: "#f0c850",
    sqft: "1,500 – 8,000 sq ft",
    term: "5–10 years",
    rent: "$160–$220 / sq ft NNN",
    available: 3,
    profile: "Luxury and ultra-premium brands seeking a curated, high-income environment that matches their positioning and protects their brand equity.",
    requirements: ["Luxury or premium brand classification", "By-invitation leasing process", "Minimum 5-year term commitment", "Adherence to luxury wing design standards"],
    benefits: ["Dedicated luxury wing entrance", "Scent + sound environment control", "$285K average visitor HHI", "3.2-hr average dwell in wing", "Custom millwork consultation included", "Separate cleaning & security protocols"],
    process: ["Invitation or curated inquiry", "Brand vetting & committee review", "Private site tour & concept discussion", "LOI + design concept submission", "Lease execution", "White-glove build-out coordination"],
  },
  {
    id: "popup",
    name: "Pop-Up & Experiential",
    tagline: "Create the moment. Own the conversation.",
    color: "#4af0ff",
    sqft: "300 – 3,000 sq ft",
    term: "90 days – 12 months",
    rent: "$100–$150 / sq ft (all-in)",
    available: 12,
    profile: "Digital-native brands, DTC disruptors, collab launches, and limited-edition concepts testing physical retail or generating cultural moments.",
    requirements: ["No minimum term — rolling availability", "Turnkey or custom build-out options", "Brand concept presentation required", "Co-marketing participation expected"],
    benefits: ["High-traffic atrium and corridor positions", "Turnkey shell packages available", "Social content production support included", "40+ brand-to-physical success cases", "Integrated into property social channels", "Flexible exit terms"],
    process: ["Online inquiry submission", "Concept review (5 business days)", "Space selection & term agreement", "Build-out commencement (7–14 days)", "Opening & co-marketing activation", "Optional term renewal"],
  },
  {
    id: "fnb",
    name: "Food & Beverage",
    tagline: "Dining is the destination. Make it yours.",
    color: "#d4a843",
    sqft: "500 – 8,000 sq ft",
    term: "5–15 years",
    rent: "$80–$120 / sq ft NNN",
    available: 6,
    profile: "Innovative restaurant concepts, celebrity chef collaborations, and F&B operators who want access to 55M annual visitors with proven high spend-per-head.",
    requirements: ["Proven F&B operational track record", "Concept fit with property food strategy", "Full liquor license capability preferred", "Minimum $42 average check target"],
    benefits: ["$900+ per sq ft average F&B revenue on property", "$42 average F&B spend per visitor", "Three distinct dining zones to choose from", "Outdoor terrace access on select units", "The Moxy residency program available", "Event catering rights negotiable"],
    process: ["Concept submission & culinary review", "Tasting event (for restaurant concepts)", "Space & zone selection", "LOI and lease negotiation", "Health permit & design coordination", "Soft opening support"],
  },
];

const availabilityMap: Record<string, { zone: string; sqft: string; floor: string; status: string }[]> = {
  flagship: [
    { zone: "Central Atrium — North", sqft: "28,400 sq ft", floor: "Ground + Mezzanine", status: "Available Q1 2026" },
    { zone: "Main Entrance — East Wing", sqft: "41,200 sq ft", floor: "Ground", status: "Available Now" },
  ],
  luxury: [
    { zone: "Luxury Corridor — Unit L04", sqft: "2,800 sq ft", floor: "Ground", status: "Available Now" },
    { zone: "Luxury Corridor — Unit L07", sqft: "4,100 sq ft", floor: "Ground", status: "Available Q2 2026" },
    { zone: "Luxury Wing Extension — L11", sqft: "6,600 sq ft", floor: "Ground", status: "Pre-leasing" },
  ],
  popup: [
    { zone: "Atrium Pop-Up Node A", sqft: "400 sq ft", floor: "Ground", status: "Available Now" },
    { zone: "Atrium Pop-Up Node B", sqft: "800 sq ft", floor: "Ground", status: "Available Now" },
    { zone: "West Corridor Activation", sqft: "1,200 sq ft", floor: "Ground", status: "Available Feb 2026" },
    { zone: "Entertainment Wing Kiosk", sqft: "320 sq ft", floor: "Ground", status: "Available Now" },
  ],
  fnb: [
    { zone: "The Moxy — Station 12", sqft: "680 sq ft", floor: "Level 2", status: "Available Now" },
    { zone: "The Moxy — Station 14", sqft: "920 sq ft", floor: "Level 2", status: "Available Now" },
    { zone: "Fine Dining Pad — Atrium South", sqft: "4,200 sq ft", floor: "Ground + Patio", status: "Pre-leasing" },
    { zone: "Ice Rink Café Position", sqft: "1,100 sq ft", floor: "Ice Level", status: "Available Now" },
  ],
};

export default function LeaseModule({ open, onClose }: LeaseModuleProps) {
  const [active, setActive] = useState("flagship");
  const curr = paths.find(p => p.id === active)!;
  const availability = availabilityMap[active] || [];

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 200,
      background: "rgba(0,0,10,0.96)",
      backdropFilter: "blur(20px)",
      overflow: "auto",
      animation: "modalIn 0.4s cubic-bezier(0.16,1,0.3,1)"
    }}>
      <style>{`@keyframes modalIn{from{opacity:0;transform:scale(0.97)}to{opacity:1;transform:scale(1)}} @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}`}</style>

      {/* Header */}
      <div style={{
        position: "sticky", top: 0, zIndex: 10,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: 12, padding: "20px 6vw",
        background: "rgba(0,0,10,0.95)",
        borderBottom: "1px solid rgba(212,168,67,0.1)",
        backdropFilter: "blur(20px)"
      }}>
        <div>
          <span className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(212,168,67,0.5)", letterSpacing: "0.25em", textTransform: "uppercase", display: "block", marginBottom: 4 }}>Phase 2 Module</span>
          <span className="font-display" style={{ fontSize: "1.2rem", fontWeight: 600, color: "#f2ede4", letterSpacing: "-0.01em" }}>Leasing Paths</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
          {paths.map(p => (
            <button key={p.id} onClick={() => setActive(p.id)} style={{
              padding: "8px 14px", border: "none", cursor: "none",
              background: active === p.id ? `${p.color}15` : "transparent",
              color: active === p.id ? p.color : "rgba(168,160,154,0.4)",
              borderBottom: `2px solid ${active === p.id ? p.color : "transparent"}`,
              fontSize: "0.6rem", fontFamily: "Syne, sans-serif", fontWeight: 600,
              transition: "all 0.25s", letterSpacing: "0.05em"
            }}>{p.name.split(" ")[0]}</button>
          ))}
          <button onClick={onClose} style={{ marginLeft: 12, background: "none", border: "1px solid rgba(212,168,67,0.2)", color: "rgba(168,160,154,0.6)", cursor: "none", padding: "8px 10px" }}>
            <X size={16} />
          </button>
        </div>
      </div>

      <div key={active} style={{ padding: "48px 6vw 80px", animation: "fadeUp 0.45s cubic-bezier(0.16,1,0.3,1)" }}>

        {/* Hero band */}
        <div style={{
          display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between",
          gap: 32, padding: "44px 44px", marginBottom: 48,
          background: `linear-gradient(135deg, ${curr.color}08, rgba(7,7,26,0.9))`,
          border: `1px solid ${curr.color}20`, position: "relative", overflow: "hidden"
        }}>
          <div style={{ flex: 1, minWidth: 260 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "4px 12px", border: `1px solid ${curr.color}30`, marginBottom: 16 }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: curr.color }} />
              <span className="font-mono" style={{ fontSize: "0.55rem", color: curr.color, letterSpacing: "0.2em", textTransform: "uppercase" }}>{curr.available} unit{curr.available !== 1 ? "s" : ""} available</span>
            </div>
            <h2 className="font-display" style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 600, letterSpacing: "-0.025em", color: "#f2ede4", lineHeight: 1.05, marginBottom: 10 }}>{curr.name}</h2>
            <p className="font-display" style={{ fontSize: "1rem", fontStyle: "italic", color: curr.color, marginBottom: 16 }}>{curr.tagline}</p>
            <p style={{ color: "rgba(168,160,154,0.7)", lineHeight: 1.7, maxWidth: 480, fontSize: "0.88rem" }}>{curr.profile}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0, minWidth: 200 }}>
            {[
              { l: "Typical Size", v: curr.sqft },
              { l: "Lease Term", v: curr.term },
              { l: "Asking Rent", v: curr.rent },
            ].map(s => (
              <div key={s.l} style={{ padding: "14px 20px", background: "rgba(0,0,10,0.6)", borderBottom: `1px solid ${curr.color}10` }}>
                <div className="font-mono" style={{ fontSize: "0.5rem", color: "rgba(168,160,154,0.35)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 5 }}>{s.l}</div>
                <div className="font-mono" style={{ fontSize: "0.82rem", color: curr.color }}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: 32, marginBottom: 48 }}>
          {/* Benefits */}
          <div style={{ padding: "28px", background: "rgba(7,7,26,0.8)", border: `1px solid ${curr.color}10` }}>
            <div className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(168,160,154,0.3)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 20 }}>What You Get</div>
            {curr.benefits.map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <Check size={11} color={curr.color} style={{ marginTop: 2, flexShrink: 0 }} />
                <span style={{ color: "rgba(168,160,154,0.75)", fontSize: "0.82rem", lineHeight: 1.5 }}>{b}</span>
              </div>
            ))}
          </div>

          {/* Requirements */}
          <div style={{ padding: "28px", background: "rgba(7,7,26,0.8)", border: `1px solid ${curr.color}10` }}>
            <div className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(168,160,154,0.3)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 20 }}>Requirements</div>
            {curr.requirements.map((r, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <div style={{ width: 4, height: 4, borderRadius: "50%", background: `${curr.color}60`, marginTop: 6, flexShrink: 0 }} />
                <span style={{ color: "rgba(168,160,154,0.75)", fontSize: "0.82rem", lineHeight: 1.5 }}>{r}</span>
              </div>
            ))}
          </div>

          {/* Process */}
          <div style={{ padding: "28px", background: "rgba(7,7,26,0.8)", border: `1px solid ${curr.color}10` }}>
            <div className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(168,160,154,0.3)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 20 }}>Leasing Process</div>
            {curr.process.map((step, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <span className="font-mono" style={{ fontSize: "0.6rem", color: `${curr.color}50`, minWidth: 18, marginTop: 1 }}>0{i + 1}</span>
                <span style={{ color: "rgba(168,160,154,0.75)", fontSize: "0.82rem", lineHeight: 1.5 }}>{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Availability table */}
        <div style={{ marginBottom: 40 }}>
          <div className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(168,160,154,0.3)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16 }}>Current Availability</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {availability.map((a, i) => (
              <div key={i} style={{
                display: "grid", gridTemplateColumns: "1fr auto auto auto",
                gap: 20, alignItems: "center", padding: "16px 20px",
                background: "rgba(7,7,26,0.7)", border: "1px solid rgba(255,255,255,0.03)"
              }}>
                <div>
                  <div style={{ color: "#f2ede4", fontSize: "0.85rem", marginBottom: 3 }}>{a.zone}</div>
                  <div className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(168,160,154,0.4)" }}>{a.floor}</div>
                </div>
                <span className="font-mono" style={{ fontSize: "0.7rem", color: curr.color }}>{a.sqft}</span>
                <span style={{
                  padding: "4px 10px", fontSize: "0.55rem",
                  fontFamily: "Syne Mono, monospace", letterSpacing: "0.1em",
                  background: a.status.includes("Now") ? `${curr.color}15` : "rgba(255,255,255,0.04)",
                  color: a.status.includes("Now") ? curr.color : "rgba(168,160,154,0.4)",
                  border: `1px solid ${a.status.includes("Now") ? curr.color + "30" : "rgba(255,255,255,0.06)"}`
                }}>{a.status}</span>
                <button className="mag-btn mag-btn-ghost" style={{ padding: "8px 16px", fontSize: "0.55rem" }}
                  onClick={() => { onClose(); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 400); }}>
                  <span>Inquire</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div style={{
          display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24,
          padding: "36px 40px",
          background: `linear-gradient(135deg, ${curr.color}06, transparent)`,
          border: `1px solid ${curr.color}12`
        }}>
          <div>
            <h3 className="font-display" style={{ fontSize: "1.6rem", fontWeight: 600, letterSpacing: "-0.02em", color: "#f2ede4", marginBottom: 6 }}>Ready to move forward?</h3>
            <p style={{ color: "rgba(168,160,154,0.55)", fontSize: "0.82rem" }}>Our leasing team responds within 24 hours with availability details and a custom proposal.</p>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <button className="mag-btn mag-btn-primary" onClick={() => { onClose(); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 400); }}>
              <span>Submit Leasing Inquiry</span><ArrowRight size={13} />
            </button>
            <button className="mag-btn mag-btn-ghost"><span>Download Leasing Deck</span></button>
          </div>
        </div>
      </div>
    </div>
  );
}
