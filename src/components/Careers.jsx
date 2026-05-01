import { Reveal, Icon } from "../utils";

const roles = [
  "2D Animator", "3D Animator", "Character Designer", "Modeling Artist",
  "Texturing Artist", "Lighting Artist", "Rigging Artist", "VFX Artist",
  "Compositor", "Video Editor", "Motion Graphics Artist",
];

const industries = ["Films", "OTT Platforms", "Gaming Studios", "Digital Content", "Advertising", "Immersive Media"];

// Constant for the font to keep the code clean
const MONTSERRAT = '"Montserrat", sans-serif';

export default function Careers() {
  return (
    <section style={{ background: "#ffffff", padding: "100px 24px" }} id="careers">
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <Reveal style={{ textAlign: "center", marginBottom: 64 }}>
          <span className="section-tag" style={{ fontFamily: MONTSERRAT }}>Career Pathways</span>
          <h2 style={{ fontFamily: MONTSERRAT, color: "#13296e", fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 700 }}>
            Outcomes &amp; Career Opportunities
          </h2>
          <p style={{ fontFamily: MONTSERRAT, color: "#666", marginTop: 20, fontSize: "1rem", maxWidth: 580, marginLeft: "auto", marginRight: "auto" }}>
            Graduates are ready for creative career roles across films, OTT, gaming, digital content, and immersive media sectors.
          </p>
        </Reveal>

        {/* Role tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center", marginBottom: 60 }}>
          {roles.map((role, i) => (
            <Reveal key={i} delay={`delay-${Math.min((i % 4 + 1) * 100, 400)}`}>
              <div style={{ background: "transparent", border: "1.5px solid rgba(19,41,110,0.3)", borderRadius: 8, padding: "14px 24px", cursor: "default", transition: "all 0.3s", display: "flex", alignItems: "center", gap: 10 }}
                onMouseEnter={e => { e.currentTarget.style.background = "#13296e"; e.currentTarget.style.borderColor = "#13296e"; e.currentTarget.querySelector("span").style.color = "#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(19,41,110,0.3)"; e.currentTarget.querySelector("span").style.color = "#13296e"; }}>
                <Icon name="star" size={11} color="#c2090a" />
                <span style={{ fontFamily: MONTSERRAT, color: "#13296e", fontSize: "0.92rem", fontWeight: 500, transition: "color 0.3s" }}>{role}</span>
              </div>
            </Reveal>
          ))}
        </div>

    

        {/* Faculty */}
        <div style={{ marginTop: 80, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 48, alignItems: "center" }}>
          <Reveal type="slide-left">
            <span className="section-tag" style={{ fontFamily: MONTSERRAT }}>Faculty</span>
            <h3 style={{ fontFamily: MONTSERRAT, color: "#13296e", fontSize: "2rem", fontWeight: 700, marginBottom: 20 }}>
              Learn From<br />Industry Experts
            </h3>
            <p style={{ fontFamily: MONTSERRAT, color: "#666", fontSize: "0.95rem", lineHeight: 1.75 }}>
              Our faculty comprises professionals with real industry experience offering mentorship, critiques, and insights that go beyond textbooks. Each instructor brings years of hands-on production work from studios across India and abroad.
            </p>
            
          </Reveal>
         <Reveal type="slide-right" delay="delay-200">
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
    {[["15+", "Industry Experts"], ["10+", "Years Avg Experience"], ["500+", "Students Mentored"], ["50+", "Industry Projects"]].map(([stat, label], i) => (
      <div
        key={i}
        style={{
          padding: "28px 20px",
          textAlign: "center",
          borderRadius: 16,
          background: "linear-gradient(135deg,rgba(19,41,110,0.12),rgba(19,41,110,0.07))",
          border: "1px solid rgba(19,41,110,0.25)",
          position: "relative",
          overflow: "hidden",
          transition: "all 0.3s"
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = "rgba(19,41,110,0.35)";
          e.currentTarget.style.transform = "translateY(-4px)";
          e.currentTarget.style.boxShadow = "0 12px 30px rgba(19,41,110,0.12)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = "rgba(19,41,110,0.15)";
          e.currentTarget.style.transform = "";
          e.currentTarget.style.boxShadow = "";
        }}
      >
        {/* Top-right corner arc */}
        <div style={{ position: "absolute", top: 0, right: 0, width: 60, height: 60, border: "2px solid rgba(19,41,110,0.2)", borderRadius: "0 16px 0 60px", pointerEvents: "none" }} />
        {/* Bottom-left corner arc */}
        <div style={{ position: "absolute", bottom: 0, left: 0, width: 60, height: 60, border: "2px solid rgba(19,41,110,0.2)", borderRadius: "0 60px 0 16px", pointerEvents: "none" }} />
        <p style={{ fontFamily: MONTSERRAT, color: "#c2090a", fontSize: "2.2rem", fontWeight: 700 }}>{stat}</p>
        <p style={{ fontFamily: MONTSERRAT, color: "#666", fontSize: "0.78rem", marginTop: 6 }}>{label}</p>
      </div>
    ))}
  </div>
</Reveal>
        </div>
      </div>
    </section>
  );
}