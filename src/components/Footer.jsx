import ccaLogo from "../assets/CCA Logo.webp";
import sanskritiLogo from "../assets/SU Logo.jpg";

// Reusable font constant
const MONTSERRAT = '"Montserrat", sans-serif';

export default function Footer() {
  return (
    <footer style={{ background: "linear-gradient(180deg,#0d1e60 0%,#081440 100%)", borderTop: "2px solid #9b0c0a", padding: "56px 24px 32px", position: "relative", overflow: "hidden" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 2 }}>

        {/* Top logo bar */}
        <div style={{ display: "flex", alignItems: "center", paddingBottom: 36, marginBottom: 36, borderBottom: "1px solid rgba(255,255,255,0.1)", flexWrap: "wrap", gap: 20 }}>

          {/* Sanskriti logo — linked */}
          <a href="https://www.sanskriti.edu.in/" target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", textDecoration: "none", opacity: 1, transition: "opacity 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >
            <img src={sanskritiLogo} alt="Sanskriti University" style={{ height: 50, width: "auto", objectFit: "contain" }}
              onError={e => { e.currentTarget.style.display = "none"; e.currentTarget.nextSibling.style.display = "flex"; }} />
            {/* Fallback */}
            <div style={{ display: "none", alignItems: "center", gap: 8 }}>
              <div style={{ width: 40, height: 40, borderRadius: 6, border: "1.5px solid rgba(255,255,255,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: "1rem", fontWeight: 700 }}>SU</span>
              </div>
              <div>
                <div style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: "1rem", fontWeight: 700, letterSpacing: "0.1em" }}>SANSKRITI</div>
                <div style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.4)", fontSize: "0.58rem", letterSpacing: "0.18em" }}>UNIVERSITY · FOR EXCELLENCE IN LIFE</div>
              </div>
            </div>
          </a>

          {/* Tagline — center */}
          <p style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.35)", fontSize: "0.78rem", lineHeight: 1.6, margin: "0 auto", maxWidth: 340, textAlign: "center" }}>
            Shaping the next generation of animation and VFX artists through industry-aligned education and hands-on creative training.
          </p>

          {/* In Association With + CCA logo — linked */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginLeft: "auto" }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.4)", fontSize: "0.52rem", letterSpacing: "0.16em", textTransform: "uppercase", lineHeight: 1.5 }}>In Association With</div>
            </div>
            <div style={{ width: 1, height: 44, background: "rgba(255,255,255,0.15)" }} />
            <a href="https://cosmoscreativeacademy.com/" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", textDecoration: "none", opacity: 1, transition: "opacity 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              <img src={ccaLogo} alt="Cosmos Creative Academy" style={{ height: 120, width: 150, objectFit: "cover" }}
                onError={e => { e.currentTarget.style.display = "none"; e.currentTarget.nextSibling.style.display = "block"; }} />
              <span style={{ fontFamily: MONTSERRAT, display: "none", color: "#fff", fontSize: "1.1rem", fontWeight: 700, letterSpacing: "0.08em" }}>CCA</span>
            </a>
          </div>
        </div>

        {/* Links grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 40, marginBottom: 40 }}>
          {[
            ["Programme", ["Overview", "Curriculum"]],
            ["Admissions", ["Apply Now", "Download Brochure"]],
          ].map(([heading, links]) => (
            <div key={heading}>
              <h4 style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: "0.9rem", marginBottom: 16, letterSpacing: "0.1em" }}>{heading}</h4>
              {links.map(l => (
                <div key={l} style={{ marginBottom: 9 }}>
                  <a href="#" style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.4)", fontSize: "0.83rem", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#c2090a"}
                    onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.4)"}>{l}</a>
                </div>
              ))}
            </div>
          ))}

          {/* Connect */}
          <div>
            <h4 style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: "0.9rem", marginBottom: 16, letterSpacing: "0.1em" }}>Connect</h4>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c2090a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
              </svg>
              <a href="tel:+919358512345" style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.6)", fontSize: "0.83rem", textDecoration: "none" }}>+91-9358-512345</a>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c2090a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/>
              </svg>
              <span style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.6)", fontSize: "0.83rem" }}>admissions@sanskriti.edu.in</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 20, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <p style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.22)", fontSize: "0.75rem" }}>© 2026 Sanskriti University × CCA · B.Des Animation & VFX. All rights reserved.</p>
          <p style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.22)", fontSize: "0.75rem" }}>Privacy Policy · Terms of Use · Sitemap</p>
        </div>
      </div>
    </footer>
  );
}