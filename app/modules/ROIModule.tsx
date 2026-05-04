"use client";
import { useState, useEffect } from "react";
import { X, ArrowRight } from "lucide-react";

interface ROIModuleProps {
  open: boolean;
  onClose: () => void;
}

const categories = [
  { id: "flagship", label: "Flagship Anchor", minSqft: 10000, maxSqft: 50000, salesPerSqft: 1200, rentPerSqft: 85 },
  { id: "luxury", label: "Luxury Boutique", minSqft: 1500, maxSqft: 8000, salesPerSqft: 2200, rentPerSqft: 180 },
  { id: "popup", label: "Pop-Up / Experiential", minSqft: 500, maxSqft: 3000, salesPerSqft: 900, rentPerSqft: 120 },
  { id: "fnb", label: "Food & Beverage", minSqft: 800, maxSqft: 6000, salesPerSqft: 950, rentPerSqft: 95 },
];

function AnimatedNumber({ value, prefix = "", suffix = "", decimals = 0 }: { value: number; prefix?: string; suffix?: string; decimals?: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const start = display;
    const diff = value - start;
    const duration = 600;
    const t0 = Date.now();
    const tick = () => {
      const p = Math.min((Date.now() - t0) / duration, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setDisplay(start + diff * e);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [value]); // eslint-disable-line

  const fmt = (n: number) => {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
    if (n >= 1000) return (n / 1000).toFixed(0) + "K";
    return n.toFixed(decimals);
  };

  return <span>{prefix}{fmt(display)}{suffix}</span>;
}

export default function ROIModule({ open, onClose }: ROIModuleProps) {
  const [cat, setCat] = useState(categories[0]);
  const [sqft, setSqft] = useState(15000);
  const [convRate, setConvRate] = useState(3.2);
  const [avgTicket, setAvgTicket] = useState(85);
  const [months, setMonths] = useState(12);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    setSqft(Math.round((cat.minSqft + cat.maxSqft) / 2));
  }, [cat]);

  // Calculations
  const dailyVisitors = 150685; // 55M / 365
  const capturedVisitors = dailyVisitors * (convRate / 100);
  const dailySales = capturedVisitors * avgTicket;
  const annualSales = dailySales * 365;
  const projectedSalesPerSqft = annualSales / sqft;
  const annualRent = sqft * cat.rentPerSqft;
  const annualROI = ((annualSales - annualRent) / annualRent) * 100;
  const breakEvenDays = (annualRent / annualSales) * 365;
  const projectedRevenue = annualSales * (months / 12);
  const projectedCost = annualRent * (months / 12);
  const projectedProfit = projectedRevenue - projectedCost;

  const sliderStyle = (val: number, min: number, max: number) => ({
    WebkitAppearance: "none" as const,
    width: "100%",
    height: 2,
    background: `linear-gradient(90deg, #d4a843 ${((val - min) / (max - min)) * 100}%, rgba(212,168,67,0.12) ${((val - min) / (max - min)) * 100}%)`,
    outline: "none",
    cursor: "none",
    border: "none",
  });

  if (!open) return null;

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 200,
      background: "rgba(0,0,10,0.96)",
      backdropFilter: "blur(20px)",
      overflow: "auto",
      animation: "modalIn 0.4s cubic-bezier(0.16,1,0.3,1)"
    }}>
      <style>{`
        @keyframes modalIn{from{opacity:0;transform:scale(0.97)}to{opacity:1;transform:scale(1)}}
        input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:#d4a843;cursor:none;border:2px solid #00000a;box-shadow:0 0 8px rgba(212,168,67,0.4)}
        input[type=range]::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#d4a843;cursor:none;border:2px solid #00000a}
      `}</style>

      {/* Header */}
      <div style={{
        position: "sticky", top: 0, zIndex: 10,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px 6vw",
        background: "rgba(0,0,10,0.95)",
        borderBottom: "1px solid rgba(212,168,67,0.1)",
        backdropFilter: "blur(20px)"
      }}>
        <div>
          <span className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(212,168,67,0.5)", letterSpacing: "0.25em", textTransform: "uppercase", display: "block", marginBottom: 4 }}>Phase 2 Module</span>
          <span className="font-display" style={{ fontSize: "1.2rem", fontWeight: 600, color: "#f2ede4", letterSpacing: "-0.01em" }}>Leasing ROI Calculator</span>
        </div>
        <button onClick={onClose} style={{ background: "none", border: "1px solid rgba(212,168,67,0.2)", color: "rgba(168,160,154,0.6)", cursor: "none", padding: "8px 10px" }}>
          <X size={16} />
        </button>
      </div>

      <div style={{ padding: "48px 6vw 80px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>

        {/* LEFT — Inputs */}
        <div>
          <h2 className="font-display" style={{ fontSize: "1.8rem", fontWeight: 600, letterSpacing: "-0.02em", color: "#f2ede4", marginBottom: 8 }}>
            Model your opportunity.
          </h2>
          <p style={{ color: "rgba(168,160,154,0.6)", fontSize: "0.85rem", lineHeight: 1.6, marginBottom: 40 }}>
            Adjust the inputs below to project your potential revenue, costs, and ROI at American Dream. All figures based on actual property performance data.
          </p>

          {/* Category selector */}
          <div style={{ marginBottom: 36 }}>
            <label className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(168,160,154,0.35)", letterSpacing: "0.2em", textTransform: "uppercase", display: "block", marginBottom: 12 }}>Retail Category</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
              {categories.map(c => (
                <button key={c.id} onClick={() => setCat(c)} style={{
                  padding: "14px 16px", border: `1px solid ${cat.id === c.id ? "rgba(212,168,67,0.5)" : "rgba(255,255,255,0.05)"}`,
                  background: cat.id === c.id ? "rgba(212,168,67,0.08)" : "rgba(7,7,26,0.7)",
                  color: cat.id === c.id ? "#d4a843" : "rgba(168,160,154,0.5)",
                  fontSize: "0.75rem", fontFamily: "Syne, sans-serif", fontWeight: 600,
                  cursor: "none", textAlign: "left", transition: "all 0.25s"
                }}>{c.label}</button>
              ))}
            </div>
          </div>

          {/* Sliders */}
          {[
            {
              label: "Space Size (sq ft)",
              val: sqft, min: cat.minSqft, max: cat.maxSqft, step: 100,
              display: sqft.toLocaleString() + " sq ft",
              onChange: (v: number) => setSqft(v)
            },
            {
              label: "Visitor Conversion Rate",
              val: convRate, min: 0.5, max: 10, step: 0.1,
              display: convRate.toFixed(1) + "% of daily visitors",
              onChange: (v: number) => setConvRate(v)
            },
            {
              label: "Average Transaction Value",
              val: avgTicket, min: 20, max: 500, step: 5,
              display: "$" + avgTicket,
              onChange: (v: number) => setAvgTicket(v)
            },
            {
              label: "Projection Period",
              val: months, min: 3, max: 60, step: 3,
              display: months + " months",
              onChange: (v: number) => setMonths(v)
            },
          ].map(s => (
            <div key={s.label} style={{ marginBottom: 28 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <label className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(168,160,154,0.35)", letterSpacing: "0.2em", textTransform: "uppercase" }}>{s.label}</label>
                <span className="font-mono" style={{ fontSize: "0.75rem", color: "#d4a843" }}>{s.display}</span>
              </div>
              <input type="range" min={s.min} max={s.max} step={s.step} value={s.val}
                onChange={e => s.onChange(Number(e.target.value))}
                style={sliderStyle(s.val, s.min, s.max)} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                <span className="font-mono" style={{ fontSize: "0.5rem", color: "rgba(168,160,154,0.2)" }}>{typeof s.min === "number" && s.min >= 1000 ? s.min.toLocaleString() : s.min}</span>
                <span className="font-mono" style={{ fontSize: "0.5rem", color: "rgba(168,160,154,0.2)" }}>{typeof s.max === "number" && s.max >= 1000 ? s.max.toLocaleString() : s.max}</span>
              </div>
            </div>
          ))}

          {/* Benchmark note */}
          <div style={{ padding: "16px 20px", background: "rgba(212,168,67,0.04)", border: "1px solid rgba(212,168,67,0.1)", borderLeft: "3px solid #d4a843" }}>
            <p className="font-mono" style={{ fontSize: "0.6rem", color: "rgba(168,160,154,0.5)", lineHeight: 1.6 }}>
              Benchmark: Top American Dream tenants average <strong style={{ color: "#d4a843" }}>${cat.salesPerSqft.toLocaleString()}/sq ft/yr</strong> in gross sales for the {cat.label} category. All projections use conservative visitor flow assumptions.
            </p>
          </div>
        </div>

        {/* RIGHT — Output */}
        <div style={{ position: "sticky", top: 100 }}>
          <div style={{ border: "1px solid rgba(212,168,67,0.15)", background: "rgba(7,7,26,0.8)" }}>
            {/* Header */}
            <div style={{ padding: "28px 28px 20px", borderBottom: "1px solid rgba(212,168,67,0.08)" }}>
              <div className="font-mono" style={{ fontSize: "0.55rem", color: "rgba(212,168,67,0.5)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 6 }}>{months}-Month Projection · {cat.label}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <div className="font-display" style={{ fontSize: "3rem", fontWeight: 600, color: projectedProfit >= 0 ? "#d4a843" : "#ff6060", lineHeight: 1 }}>
                  <AnimatedNumber value={projectedProfit} prefix="$" />
                </div>
                <span className="font-mono" style={{ fontSize: "0.6rem", color: "rgba(168,160,154,0.4)", letterSpacing: "0.1em" }}>projected profit</span>
              </div>
            </div>

            {/* Metrics grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "rgba(212,168,67,0.05)" }}>
              {[
                { label: "Projected Revenue", val: projectedRevenue, color: "#d4a843", prefix: "$" },
                { label: "Est. Occupancy Cost", val: projectedCost, color: "#f2ede4", prefix: "$" },
                { label: "Sales per Sq Ft / Yr", val: projectedSalesPerSqft, color: "#4af0ff", prefix: "$", suffix: "" },
                { label: "Return on Rent Cost", val: annualROI, color: annualROI > 100 ? "#d4a843" : "#f2ede4", suffix: "%" },
                { label: "Captured Visitors / Day", val: capturedVisitors, color: "#d4a843" },
                { label: "Break-Even Timeline", val: breakEvenDays, color: "#f2ede4", suffix: " days" },
              ].map(m => (
                <div key={m.label} style={{ padding: "20px 22px", background: "rgba(7,7,26,0.9)" }}>
                  <div className="font-mono" style={{ fontSize: "0.5rem", color: "rgba(168,160,154,0.3)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 6 }}>{m.label}</div>
                  <div className="font-display" style={{ fontSize: "1.5rem", fontWeight: 600, color: m.color, lineHeight: 1 }}>
                    <AnimatedNumber value={m.val} prefix={m.prefix || ""} suffix={m.suffix || ""} />
                  </div>
                </div>
              ))}
            </div>

            {/* Bar chart — 12 month projection */}
            <div style={{ padding: "24px 28px", borderTop: "1px solid rgba(212,168,67,0.06)" }}>
              <div className="font-mono" style={{ fontSize: "0.5rem", color: "rgba(168,160,154,0.3)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>Monthly Revenue Ramp</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 60 }}>
                {Array.from({ length: 12 }).map((_, i) => {
                  const ramp = 0.6 + (i / 11) * 0.4 + Math.sin(i * 0.8) * 0.05;
                  const monthRev = (projectedRevenue / months) * ramp;
                  const pct = Math.min(monthRev / ((projectedRevenue / months) * 1.1), 1);
                  return (
                    <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                      <div style={{
                        width: "100%",
                        height: Math.round(pct * 50) + "px",
                        background: i < months ? `linear-gradient(to top, #7a5e20, #d4a843)` : "rgba(212,168,67,0.08)",
                        transition: "height 0.6s cubic-bezier(0.16,1,0.3,1)"
                      }} />
                      <span className="font-mono" style={{ fontSize: "0.4rem", color: "rgba(168,160,154,0.2)" }}>
                        {["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][i]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA */}
            <div style={{ padding: "20px 28px 28px", borderTop: "1px solid rgba(212,168,67,0.06)" }}>
              <p style={{ color: "rgba(168,160,154,0.5)", fontSize: "0.75rem", lineHeight: 1.5, marginBottom: 16 }}>
                Ready to lock in these numbers? Our leasing team can build a full financial model specific to your brand.
              </p>
              <button className="mag-btn mag-btn-primary" style={{ width: "100%", justifyContent: "center" }}
                onClick={() => { onClose(); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 400); }}>
                <span>Get a Custom Projection</span><ArrowRight size={13} />
              </button>
            </div>
          </div>

          <p style={{ color: "rgba(168,160,154,0.2)", fontSize: "0.65rem", marginTop: 12, textAlign: "center", lineHeight: 1.5 }}>
            Projections are illustrative based on property averages. Actual results vary by category, brand, and execution.
          </p>
        </div>
      </div>
    </div>
  );
}
