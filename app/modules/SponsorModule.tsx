"use client";
import { useState, useEffect } from "react";
import { X, ArrowRight } from "lucide-react";

interface SponsorModuleProps {
  open: boolean;
  onClose: () => void;
}

const activationExamples = [
  { brand: "Samsung", type: "Product Launch", location: "Central Atrium", reach: "2.1M impressions", duration: "3 days", outcome: "Sold out Galaxy S24 launch inventory in 48 hrs" },
  { brand: "Pepsi", type: "Taste Experience", location: "Nickelodeon Universe", reach: "850K interactions", duration: "6 weeks", outcome: "42% brand preference lift among 18–34 demo" },
  { brand: "American Express", type: "Lounge Activation", location: "Luxury Wing", reach: "180K qualified visitors", duration: "Permanent", outcome: "Highest card acquisition rate of any physical activation" },
  { brand: "Nike", type: "Athlete Experience", location: "Ice Rink + Stage", reach: "3.4M social impressions", duration: "Weekend", outcome: "Generated $1.2M in earned media value" },
];

const audienceSegments = [
  { label: "Millennials (25–40)", pct: 34, color: "#d4a843" },
  { label: "Gen X (41–56)", pct: 28, color: "#c09020" },
  { label: "Gen Z (18–24)", pct: 22, color: "#4af0ff" },
  { label: "Boomers (57+)", pct: 10, color: "#80c8f0" },
  { label: "Under 18", pct: 6, color: "#f0c850" },
];

const mediaReach = [
  { channel: "On-Property Digital (screens)", impressions: "280M/yr", cost: "Included in partnership" },
  { channel: "Property App (500K+ users)", impressions: "60M/yr", cost: "Included" },
  { channel: "Social Media (@americandream)", impressions: "120M/yr", cost: "Co-branded content" },
  { channel: "Email Database", impressions: "18M sends/yr", cost: "Co-branded campaigns" },
  { channel: "PR & Media Outreach", impressions: "300M+ earned/yr", cost: "Partner inclusion" },
  { channel: "OOH (highway + transit)", impressions: "2.2B/yr", cost: "Separate rate card" },
];

export default function SponsorModule({ open, onClose }: SponsorModuleProps) {
  const [activeTab, setActiveTab] = useState("audience");

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  const tabs = [
    { id: "audience", label: "Audience Deep-Dive" },
    { id: "activations", label: "Activation Examples" },
    { id: "media", label: "Media Reach" },
  ];

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 200,
      background: "rgba(0,0,10,0.96)",
      backdropFilter: "blur(20px)",
      overflow: "auto",
      animation: "modalIn 0.4s cubic-bezier(0.16,1,0.3,1)"
    }}>
      <style>{`@keyframes modalIn{from{opacity:0;transform:scale(0.97)}to{opacity:1;transform:scale(1)}}`}</style>

      {/* Header */}
      <div style={{
        position: "sticky", top: 0, zIndex: 10,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: 12,
        padding: "20px 6vw",
        background: "rgba(0,0,10,0.95)",
        borderBottom: "1px solid rgba(212,168,67,0.1)",
        backdropFilter: "blur(20px)"
      }}>
        <div>
          <span className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(212,168,67,0.5)", letterSpacing: "0.25em", textTransform: "uppercase", display: "block", marginBottom: 4 }}>Phase 2 Module</span>
          <span className="font-display" style={{ fontSize: "1.2rem", fontWeight: 600, color: "#f2ede4", letterSpacing: "-0.01em" }}>Sponsorship Deep-Dive</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ display: "flex", gap: 2 }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
                padding: "8px 16px", border: "none", cursor: "none",
                background: activeTab === t.id ? "rgba(212,168,67,0.12)" : "transparent",
                color: activeTab === t.id ? "#d4a843" : "rgba(168,160,154,0.4)",
                fontSize: "0.6rem", fontFamily: "Syne Mono, monospace",
                letterSpacing: "0.1em", textTransform: "uppercase", transition: "all 0.25s"
              }}>{t.label}</button>
            ))}
          </div>
          <button onClick={onClose} style={{ background: "none", border: "1px solid rgba(212,168,67,0.2)", color: "rgba(168,160,154,0.6)", cursor: "none", padding: "8px 10px" }}>
            <X size={16} />
          </button>
        </div>
      </div>

      <div key={activeTab} style={{ padding: "48px 6vw 80px", animation: "fadeSlideIn 0.4s cubic-bezier(0.16,1,0.3,1)" }}>
        <style>{`@keyframes fadeSlideIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}`}</style>

        {/* AUDIENCE TAB */}
        {activeTab === "audience" && (
          <div>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 600, letterSpacing: "-0.025em", marginBottom: 8 }}>
              The audience money can't buy elsewhere.
            </h2>
            <p style={{ color: "rgba(168,160,154,0.65)", maxWidth: 560, lineHeight: 1.7, marginBottom: 48 }}>
              55M annual visitors — pre-qualified by the decision to spend a half-day at a premium destination. Not scrolling past an ad. Here. Present. Spending.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
              {/* Age breakdown */}
              <div>
                <div className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(168,160,154,0.3)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 20 }}>Age Breakdown</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {audienceSegments.map((seg, i) => (
                    <div key={seg.label}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ color: "rgba(168,160,154,0.7)", fontSize: "0.82rem" }}>{seg.label}</span>
                        <span className="font-mono" style={{ color: seg.color, fontSize: "0.78rem" }}>{seg.pct}%</span>
                      </div>
                      <div style={{ height: 3, background: "rgba(255,255,255,0.04)", borderRadius: 2 }}>
                        <div style={{
                          height: "100%", borderRadius: 2,
                          background: `linear-gradient(90deg, ${seg.color}80, ${seg.color})`,
                          width: seg.pct + "%",
                          animation: `barGrow 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s both`
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
                <style>{`@keyframes barGrow{from{width:0}}`}</style>
              </div>

              {/* Key psychographic stats */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
                {[
                  { val: "$124K", lab: "Median HHI", note: "vs $82K national" },
                  { val: "67%", lab: "College+", note: "vs 38% national" },
                  { val: "4.2×", lab: "Repeat Visits/yr", note: "Built-in loyalty" },
                  { val: "91%", lab: "Social Active", note: "Content amplifiers" },
                  { val: "22%", lab: "International", note: "Global reach" },
                  { val: "5.8 hrs", lab: "Avg Visit Length", note: "Attractor-extended" },
                  { val: "$284", lab: "Avg Daily Spend", note: "Per visitor, on-property" },
                  { val: "48%", lab: "Age 25–44", note: "Decision-making prime" },
                ].map(s => (
                  <div key={s.lab} style={{ padding: "18px 16px", background: "rgba(7,7,26,0.8)", border: "1px solid rgba(212,168,67,0.06)" }}>
                    <div className="font-display" style={{ fontSize: "1.6rem", fontWeight: 600, color: "#d4a843", lineHeight: 1 }}>{s.val}</div>
                    <div className="font-mono" style={{ fontSize: "0.5rem", color: "#f2ede4", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 5 }}>{s.lab}</div>
                    <div style={{ fontSize: "0.65rem", color: "rgba(168,160,154,0.35)", marginTop: 2 }}>{s.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ACTIVATIONS TAB */}
        {activeTab === "activations" && (
          <div>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 600, letterSpacing: "-0.025em", marginBottom: 8 }}>
              Proven results. Real brands.
            </h2>
            <p style={{ color: "rgba(168,160,154,0.65)", maxWidth: 560, lineHeight: 1.7, marginBottom: 48 }}>
              A selection of brand activations that used American Dream as their launch pad — and what happened next.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {activationExamples.map((ex, i) => (
                <div key={ex.brand} style={{
                  display: "grid", gridTemplateColumns: "80px 1fr 1fr 1fr",
                  gap: 24, alignItems: "center",
                  padding: "28px 24px",
                  background: "rgba(7,7,26,0.8)", border: "1px solid rgba(255,255,255,0.04)",
                  animation: `fadeSlideIn 0.5s cubic-bezier(0.16,1,0.3,1) ${i * 0.07}s both`
                }}>
                  <div className="font-display" style={{ fontSize: "1.2rem", fontWeight: 600, color: "#d4a843" }}>{ex.brand}</div>
                  <div>
                    <div className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(212,168,67,0.5)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>{ex.type}</div>
                    <div style={{ color: "rgba(168,160,154,0.6)", fontSize: "0.78rem" }}>{ex.location} · {ex.duration}</div>
                  </div>
                  <div>
                    <div className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(168,160,154,0.3)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>Reach</div>
                    <div style={{ color: "#f2ede4", fontSize: "0.85rem", fontWeight: 500 }}>{ex.reach}</div>
                  </div>
                  <div>
                    <div className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(168,160,154,0.3)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>Outcome</div>
                    <div style={{ color: "rgba(168,160,154,0.75)", fontSize: "0.78rem", lineHeight: 1.5 }}>{ex.outcome}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 40, textAlign: "center" }}>
              <button className="mag-btn mag-btn-primary"
                onClick={() => { onClose(); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 400); }}>
                <span>Start Your Activation</span><ArrowRight size={13} />
              </button>
            </div>
          </div>
        )}

        {/* MEDIA TAB */}
        {activeTab === "media" && (
          <div>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 600, letterSpacing: "-0.025em", marginBottom: 8 }}>
              Your brand, everywhere they look.
            </h2>
            <p style={{ color: "rgba(168,160,154,0.65)", maxWidth: 560, lineHeight: 1.7, marginBottom: 48 }}>
              American Dream's media ecosystem reaches well beyond the property. Every partnership plugs into a multi-channel amplification machine.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 2 }}>
              {mediaReach.map((m, i) => (
                <div key={m.channel} style={{
                  padding: "28px 24px", background: "rgba(7,7,26,0.8)", border: "1px solid rgba(212,168,67,0.06)",
                  animation: `fadeSlideIn 0.5s cubic-bezier(0.16,1,0.3,1) ${i * 0.07}s both`
                }}>
                  <div className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(212,168,67,0.5)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>{m.channel}</div>
                  <div className="font-display" style={{ fontSize: "1.8rem", fontWeight: 600, color: "#f2ede4", lineHeight: 1, marginBottom: 8 }}>{m.impressions}</div>
                  <div style={{ color: "rgba(168,160,154,0.4)", fontSize: "0.75rem" }}>{m.cost}</div>
                </div>
              ))}
            </div>
            <div style={{
              marginTop: 48, padding: "32px",
              background: "rgba(212,168,67,0.04)", border: "1px solid rgba(212,168,67,0.12)",
              display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20
            }}>
              <div>
                <div className="font-display" style={{ fontSize: "2.5rem", fontWeight: 600, color: "#d4a843" }}>3B+</div>
                <div style={{ color: "rgba(168,160,154,0.6)", fontSize: "0.85rem" }}>Total annual brand impressions available across all channels</div>
              </div>
              <button className="mag-btn mag-btn-primary"
                onClick={() => { onClose(); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 400); }}>
                <span>Request Media Kit</span><ArrowRight size={13} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
