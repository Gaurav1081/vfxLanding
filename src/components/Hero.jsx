import { useState, useEffect } from "react";
import { Icon } from "../utils";
import heroBanner from "../assets/hero2.webp";

const indianStates = [
  "Andhra Pradesh","Assam","Bihar","Delhi","Gujarat","Haryana","Himachal Pradesh",
  "Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Odisha","Punjab",
  "Rajasthan","Tamil Nadu","Telangana","Uttar Pradesh","Uttarakhand","West Bengal",
];

const MONTSERRAT = '"Montserrat", sans-serif';

const HeroEnquiryForm = () => {
  const [form, setForm] = useState({ name:"", phone:"", email:"", state:"", city:"", stream:"", agreed:false });
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div style={{ textAlign:"center", padding:"24px 0" }}>
        <div style={{ width:56, height:56, borderRadius:"50%", background:"rgba(194,9,10,0.1)", border:"2px solid #c2090a", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
          <Icon name="check" size={24} color="#c2090a" strokeWidth={2.5} />
        </div>
        <h3 style={{ fontFamily: MONTSERRAT, color:"#13296e", fontSize:"1.1rem", marginBottom:8 }}>Enquiry Received!</h3>
        <p style={{ fontFamily: MONTSERRAT, color:"#666", fontSize:"0.82rem" }}>Our admissions team will contact you within 24 hours.</p>
      </div>
    );
  }

  const inputStyle = {
    fontFamily: MONTSERRAT,
    background:"#f8f9fd",
    border:"1.5px solid #dde1ec", color:"#1a1a2e",
    padding:"10px 14px 10px 38px", borderRadius:8, fontSize:"0.85rem",
    outline:"none", width:"100%", transition:"border-color 0.3s, box-shadow 0.3s",
    boxSizing: "border-box",
  };
  const selectStyle = { ...inputStyle, WebkitAppearance:"none", cursor:"pointer" };

  return (
    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} style={{ display:"flex", flexDirection:"column", gap:10 }}>
      {/* Name */}
      <div style={{ position:"relative" }}>
        <div style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#9b0c0a" }}><Icon name="user" size={14} /></div>
        <input style={inputStyle} placeholder="Student Name *" required value={form.name} onChange={e => setForm({...form, name:e.target.value})}
          onFocus={e => { e.target.style.borderColor="#c2090a"; e.target.style.boxShadow="0 0 0 3px rgba(194,9,10,0.1)"; }}
          onBlur={e => { e.target.style.borderColor="#dde1ec"; e.target.style.boxShadow="none"; }} />
      </div>
      {/* Phone */}
      <div style={{ position:"relative" }}>
        <div style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", display:"flex", alignItems:"center", gap:4, zIndex:1 }}>
          <svg width="18" height="12" viewBox="0 0 18 12" style={{ borderRadius:2 }}>
            <rect width="18" height="4" fill="#FF9933"/>
            <rect y="4" width="18" height="4" fill="#fff"/>
            <rect y="8" width="18" height="4" fill="#138808"/>
            <circle cx="9" cy="6" r="1.6" fill="none" stroke="#000080" strokeWidth="0.5"/>
          </svg>
          <span style={{ fontFamily: MONTSERRAT, fontSize:"0.75rem", fontWeight:600, color:"#444" }}>+91</span>
        </div>
        <input style={{ ...inputStyle, paddingLeft:70 }} type="tel" placeholder="Mobile Number *" required value={form.phone} onChange={e => setForm({...form, phone:e.target.value})}
          onFocus={e => { e.target.style.borderColor="#c2090a"; e.target.style.boxShadow="0 0 0 3px rgba(194,9,10,0.1)"; }}
          onBlur={e => { e.target.style.borderColor="#dde1ec"; e.target.style.boxShadow="none"; }} />
      </div>
      {/* Email */}
      <div style={{ position:"relative" }}>
        <div style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#9b0c0a" }}><Icon name="mail" size={14} /></div>
        <input style={inputStyle} type="email" placeholder="Email Address *" required value={form.email} onChange={e => setForm({...form, email:e.target.value})}
          onFocus={e => { e.target.style.borderColor="#c2090a"; e.target.style.boxShadow="0 0 0 3px rgba(194,9,10,0.1)"; }}
          onBlur={e => { e.target.style.borderColor="#dde1ec"; e.target.style.boxShadow="none"; }} />
      </div>
      {/* State + City */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
        <div style={{ position:"relative" }}>
          <div style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#9b0c0a" }}><Icon name="mappin" size={14} /></div>
          <select style={selectStyle} required value={form.state} onChange={e => setForm({...form, state:e.target.value})}
            onFocus={e => { e.target.style.borderColor="#c2090a"; }} onBlur={e => { e.target.style.borderColor="#dde1ec"; }}>
            <option value="">Select State *</option>
            {indianStates.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div style={{ position:"relative" }}>
          <div style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#9b0c0a" }}><Icon name="building" size={14} /></div>
          <input style={inputStyle} placeholder="Select City *" required value={form.city} onChange={e => setForm({...form, city:e.target.value})}
            onFocus={e => { e.target.style.borderColor="#c2090a"; e.target.style.boxShadow="0 0 0 3px rgba(194,9,10,0.1)"; }}
            onBlur={e => { e.target.style.borderColor="#dde1ec"; e.target.style.boxShadow="none"; }} />
        </div>
      </div>
      {/* Stream */}
      <div style={{ position:"relative" }}>
        <div style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#9b0c0a" }}><Icon name="layers" size={14} /></div>
        <select style={selectStyle} required value={form.stream} onChange={e => setForm({...form, stream:e.target.value})}
          onFocus={e => { e.target.style.borderColor="#c2090a"; }} onBlur={e => { e.target.style.borderColor="#dde1ec"; }}>
          <option value="">Select Stream / Background *</option>
          <option>Arts</option><option>Science</option><option>Commerce</option><option>Other</option>
        </select>
      </div>
      {/* Consent */}
      <div style={{ display:"flex", alignItems:"flex-start", gap:9, marginTop:2 }}>
        <input type="checkbox" required checked={form.agreed} onChange={e => setForm({...form, agreed:e.target.checked})}
          style={{ accentColor:"#c2090a", width:14, height:14, cursor:"pointer", flexShrink:0, marginTop:2 }} />
        <p style={{ fontFamily: MONTSERRAT, color:"#666", fontSize:"0.69rem", lineHeight:1.5, margin:0 }}>
          By submitting, I agree to the <a href="#" style={{ color:"#c2090a", textDecoration:"none" }}>Privacy Policy</a> &amp; <a href="#" style={{ color:"#c2090a", textDecoration:"none" }}>Terms</a> and consent to receive communications via SMS/Email/WhatsApp.
        </p>
      </div>
      {/* Submit */}
      <button type="submit" style={{ fontFamily: MONTSERRAT, background: "#c2090a", color: "#fff", border: "none", padding:"13px", borderRadius:8, fontSize:"0.9rem", fontWeight: 600, cursor:"pointer", marginTop:2, position:"relative", overflow:"hidden" }}>
        Apply Now →
      </button>
    </form>
  );
};

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const checkSize = () => {
      setIsMobile(window.innerWidth < 480);
      setIsTablet(window.innerWidth >= 480 && window.innerWidth < 1024);
    };
    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  const isSmall = isMobile || isTablet;

  const scrollToForm = () => {
    const form = document.getElementById("hero-enquiry-form");
    if (form) form.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="about" style={{
      paddingTop: 20,
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      position: "relative",
      clipPath: isSmall ? "polygon(0 0,100% 0,100% 97%,0 100%)" : "polygon(0 0,100% 0,100% 93%,0 100%)",
      overflow: "hidden",
      backgroundImage: `url(${heroBanner})`,
      backgroundSize: "cover",
      backgroundPosition: isMobile ? "70% center" : isTablet ? "65% center" : "center",
      backgroundRepeat: "no-repeat",
      backgroundAttachment: isMobile ? "scroll" : "scroll",
      marginBottom: 0,
    }}>
      {/* Overlay */}
      <div style={{
        position:"absolute", inset:0, pointerEvents:"none",
        background: isMobile
          ? "linear-gradient(135deg, rgba(13,30,82,0.92) 0%, rgba(10,20,60,0.88) 40%, rgba(26,4,4,0.82) 80%, rgba(42,8,8,0.78) 100%)"
          : isTablet
          ? "linear-gradient(135deg, rgba(13,30,82,0.88) 0%, rgba(10,20,60,0.80) 40%, rgba(26,4,4,0.75) 80%, rgba(42,8,8,0.70) 100%)"
          : "linear-gradient(135deg, rgba(13,30,82,0.85) 0%, rgba(10,20,60,0.75) 40%, rgba(26,4,4,0.70) 80%, rgba(42,8,8,0.65) 100%)",
        zIndex:1,
      }} />

      <div style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: isMobile
          ? "72px 16px 80px"
          : isTablet
          ? "80px 24px 100px"
          : "80px 24px 120px",
        width: "100%",
        position: "relative",
        zIndex: 2,
        boxSizing: "border-box",
      }}>
        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.3); }
          }
          .pulse-dot { animation: pulse 2s ease-in-out infinite; }
          .shimmer-text {
            background: linear-gradient(90deg, #fff 0%, #c2090a 50%, #fff 100%);
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: shimmer 3s linear infinite;
          }
          @keyframes shimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
          }
        `}</style>

        {/* Main grid: stacked on mobile/tablet, side-by-side on desktop */}
        <div style={{
          display: "grid",
          gridTemplateColumns: isSmall ? "1fr" : "1fr 420px",
          gap: isSmall ? 40 : 56,
          alignItems: "center",
        }}>

          {/* LEFT: Text content */}
          <div>
            {/* Badge */}
            <div style={{
              fontFamily: MONTSERRAT,
              background: "rgba(255,255,255,0.1)",
              color: "#fff",
              padding: isMobile ? "5px 12px" : "6px 16px",
              borderRadius: 100,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: isMobile ? "0.65rem" : "0.75rem",
              marginBottom: isMobile ? 16 : 24,
              border: "1px solid rgba(255,255,255,0.2)",
            }}>
              <span className="pulse-dot" style={{ width: 6, height: 6, background: "#c2090a", borderRadius: "50%", display: "inline-block" }} />
              {isMobile ? "B.Des · Admissions Open 2026" : "B.Des Degree in Animation & VFX · Admissions Open 2026"}
            </div>

            {/* Headline */}
            <h1 style={{
              fontFamily: MONTSERRAT,
              color: "#fff",
              fontSize: isMobile ? "2.2rem" : isTablet ? "2.8rem" : "clamp(2.2rem,4.5vw,3.8rem)",
              fontWeight: 700,
              lineHeight: 1.15,
              marginBottom: 16,
            }}>
              Bring Stories<br /><span className="shimmer-text">To Life</span>
            </h1>

            <p style={{ fontFamily: MONTSERRAT, color:"rgba(255,255,255,0.5)", fontSize:"0.78rem", fontWeight:600, letterSpacing:"0.18em", textTransform:"uppercase", marginBottom:6 }}>
              Mentoring Future Creators
            </p>
            <p style={{
              fontFamily: MONTSERRAT,
              color: "rgba(255,255,255,0.72)",
              fontSize: isMobile ? "0.88rem" : "1rem",
              lineHeight: 1.78,
              marginBottom: isMobile ? 24 : 36,
            }}>
              Turn ideas into visual art with industry-focused training, hands-on projects, and portfolio building in association with Cosmic Creative Academy, a leading animation & VFX studio.
            </p>

            {/* CTA Buttons */}
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <button
                style={{
                  fontFamily: MONTSERRAT,
                  background: "#c2090a", color: "#fff", border: "none",
                  padding: isMobile ? "11px 22px" : "13px 30px",
                  borderRadius: 8, fontSize: isMobile ? "0.82rem" : "0.9rem",
                  fontWeight: 600, cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 8,
                }}
                onClick={scrollToForm}
              >
                <Icon name="arrowright" size={16} color="#fff" /> Apply Now
              </button>
              <button style={{
                fontFamily: MONTSERRAT,
                background: "transparent", border: "1px solid #fff", color: "#fff",
                padding: isMobile ? "11px 22px" : "13px 30px",
                borderRadius: 8, fontSize: isMobile ? "0.82rem" : "0.9rem",
                cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
              }}>
                <Icon name="download" size={16} color="#fff" /> Download Brochure
              </button>
            </div>

            {/* Stats */}
            <div style={{
              display: "flex",
              gap: isMobile ? 20 : 36,
              marginTop: isMobile ? 32 : 52,
              flexWrap: "wrap",
            }}>
              {[["4 YRS","Full-Time Degree"],["100%","Placement Support"],["2D+3D","Animation & VFX"],["B.Des (Hons)","Degree Awarded"]].map(([val, label]) => (
                <div key={val} style={{ borderLeft:"3px solid #c2090a", paddingLeft:14 }}>
                  <div style={{ fontFamily: MONTSERRAT, color:"#fff", fontSize: isMobile ? "1rem" : "1.2rem", fontWeight:700 }}>{val}</div>
                  <div style={{ fontFamily: MONTSERRAT, color:"rgba(255,255,255,0.45)", fontSize: isMobile ? "0.62rem" : "0.72rem", letterSpacing:"0.06em" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Form Card */}
          <div
            id="hero-enquiry-form"
            style={{
              background: "#fff",
              borderRadius: 16,
              boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
              border: "1px solid rgba(255,255,255,0.08)",
              overflow: "hidden",
              // On tablet, constrain width and center
              ...(isTablet ? { maxWidth: 500, margin: "0 auto", width: "100%" } : {}),
            }}
          >
            <div style={{ background:"#13296e", padding: isMobile ? "16px 20px" : "20px 26px" }}>
              <p style={{ fontFamily: MONTSERRAT, color:"rgba(255,255,255,0.6)", fontSize:"0.68rem", letterSpacing:"0.18em", textTransform:"uppercase", marginBottom:4 }}>Admissions Open 2026</p>
              <h3 style={{ fontFamily: MONTSERRAT, color:"#fff", fontSize: isMobile ? "1.1rem" : "1.3rem", fontWeight:700, textAlign:"center" }}>Enquiry Form</h3>
              <div style={{ display:"flex", justifyContent:"center", gap:6, marginTop:8 }}>
                <div style={{ width:28, height:3, background:"#c2090a", borderRadius:2 }} />
                <div style={{ width:12, height:3, background:"rgba(255,255,255,0.2)", borderRadius:2 }} />
                <div style={{ width:12, height:3, background:"rgba(255,255,255,0.2)", borderRadius:2 }} />
              </div>
            </div>
            <div style={{ padding: isMobile ? "16px 16px 20px" : "22px 26px 24px" }}>
              <HeroEnquiryForm />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator — hidden on mobile */}
      {!isMobile && (
        <div style={{ position:"absolute", bottom:24, left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", alignItems:"center", gap:6, zIndex:2 }}>
          <span style={{ fontFamily: MONTSERRAT, color:"rgba(255,255,255,0.3)", fontSize:"0.62rem", letterSpacing:"0.2em", textTransform:"uppercase" }}>Scroll</span>
          <div style={{ width:1, height:28, background:"linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)" }} />
        </div>
      )}
    </section>
  );
}