import { Reveal, GlowingEffect, Icon } from "../utils";

const snapshotItems = [
  { icon: "building",  text: "World-Class Infrastructure & Facilities" },
  { icon: "cpu",       text: "High-End Computer Labs" },
  { icon: "film",      text: "Green Screen / Croma Setup" },
  { icon: "monitor",   text: "Studio-Like Learning Environment" },
  { icon: "briefcase", text: "Internship & Placement Support" },
  { icon: "user",      text: "Interview preparation support" },
];

const MONTSERRAT = '"Montserrat", sans-serif';

export default function ProgramOverview() {
  const scrollToForm = () => {
    const form = document.getElementById("hero-enquiry-form");
    if (form) form.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section style={{ background: "#f4f6fb", padding: "100px 24px" }} id="about2">
      <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 64, alignItems: "center" }}>
        
        {/* LEFT: Content Side */}
        <Reveal type="slide-left">
          <span className="section-tag" style={{ fontFamily: MONTSERRAT }}>Program Overview</span>
          <h2 style={{ fontFamily: MONTSERRAT, color: "#13296e", fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 700, marginBottom: 32 }}>
            Bachelor of Design<br />in Animation &amp; VFX
          </h2>
          
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              ["Degree", "Bachelor of Design (B.Des) Hons. in Animation & VFX"],
              ["Duration", "4 Years Full-Time"],
              ["Eligibility", "10+2 in any stream (Arts / Science / Commerce)"],
              ["Mode", "On-Campus Studio Learning"],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
                <div style={{ 
                  fontFamily: MONTSERRAT, 
                  minWidth: 90, 
                  background: "#13296e", 
                  color: "#fff", 
                  borderRadius: 6, 
                  padding: "6px 12px", 
                  fontSize: "0.7rem", 
                  fontWeight: 700, 
                  letterSpacing: "0.1em", 
                  textTransform: "uppercase", 
                  textAlign: "center", 
                  flexShrink: 0 
                }}>{k}</div>
                <p style={{ fontFamily: MONTSERRAT, color: "#333", fontSize: "0.92rem", lineHeight: 1.5, paddingTop: 4 }}>{v}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 36, display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button 
              style={{ fontFamily: MONTSERRAT, background: "#13296e", color: "#fff", border: "1px solid #13296e", padding: "13px 28px", borderRadius: 8, fontSize: "0.88rem", fontWeight: 600, cursor: "pointer" }} 
              onClick={scrollToForm}
            >
              Apply Now →
            </button>
            <button 
              style={{ fontFamily: MONTSERRAT, color: "#13296e", background: "transparent", border: "1px solid #13296e", padding: "13px 28px", borderRadius: 8, fontSize: "0.88rem", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}
            >
              <Icon name="download" size={15} color="#13296e" /> Brochure
            </button>
          </div>
        </Reveal>

        {/* RIGHT: Quick Snapshot Card */}
        <Reveal delay="delay-200" type="slide-right">
          <div className="glow-card-wrap">
            <GlowingEffect spread={60} glow={true} disabled={false} proximity={100} inactiveZone={0.01} borderWidth={2} movementDuration={1.2} colors={["#c2090a", "#ff2020", "#9b0c0a"]} />
            <div style={{ background: "#13296e", borderRadius: 20, padding: "40px 36px", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", bottom: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(194,9,10,0.1)" }} />
              
              <h3 style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: "1.1rem", fontWeight: 700, marginBottom: 28, borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: 16 }}>
                Quick Snapshot
              </h3>
              
              {snapshotItems.map(({ icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(194,9,10,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon name={icon} size={16} color="#c2090a" />
                  </div>
                  <span style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.85)", fontSize: "0.92rem" }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}