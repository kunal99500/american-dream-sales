"use client";
export default function Footer(){
  return(
    <footer style={{borderTop:"1px solid rgba(212,168,67,0.06)",padding:"40px 6vw",background:"#00000a"}}>
      <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:20}}>
        <div className="font-display" style={{
          background:"linear-gradient(135deg,#f0c850,#d4a843)",
          WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",
          fontSize:"1rem",letterSpacing:"0.1em",fontWeight:600
        }}>AMERICAN DREAM</div>
        <div style={{display:"flex",gap:24}}>
          {["Privacy","Terms","Press","Careers"].map(l=>(
            <a key={l} href="#" className="font-mono" style={{fontSize:"0.58rem",color:"rgba(168,160,154,0.25)",letterSpacing:"0.15em",textTransform:"uppercase",textDecoration:"none",transition:"color 0.3s"}}
              onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.color="#d4a843"}}
              onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.color="rgba(168,160,154,0.25)"}}>{l}</a>
          ))}
        </div>
        <span className="font-mono" style={{fontSize:"0.55rem",color:"rgba(168,160,154,0.2)",letterSpacing:"0.15em"}}>© 2025 American Dream · East Rutherford, NJ</span>
      </div>
    </footer>
  );
}
