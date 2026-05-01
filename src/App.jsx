import { useEffect, useState } from "react";
import { injectStyles, Reveal } from "./utils";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MarqueeBar from "./components/MarqueeBar";
import WhyChoose from "./components/WhyChoose";
import ProgramOverview from "./components/ProgramOverview";
import Curriculum from "./components/Curriculum";
import Careers from "./components/Careers";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import vfxbg from "./assets/vfxbg2.jpeg";

// Association logo imports
import aiu  from "./assets/asso/aiu.jpg";
import icar from "./assets/asso/icar.jpg";
import naac from "./assets/asso/naac.jpg";
import ncte from "./assets/asso/ncte.jpg";
import pci  from "./assets/asso/pci.jpg";
import ugc  from "./assets/asso/ugc.jpg";

const MONTSERRAT = '"Montserrat", sans-serif';

/* ── Shared breakpoint hook ── */
function useBreakpoint() {
  const [bp, setBp] = useState({ isMobile: false, isTablet: false });
  useEffect(() => {
    const check = () => setBp({
      isMobile: window.innerWidth < 480,
      isTablet: window.innerWidth >= 480 && window.innerWidth < 768,
    });
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return bp;
}

/* ── Shared scroll-to-form helper ── */
const scrollToForm = () => {
  const form = document.getElementById("hero-enquiry-form");
  if (form) {
    form.scrollIntoView({ behavior: "smooth", block: "center" });
    form.style.transition = "box-shadow 0.4s";
    form.style.boxShadow = "0 0 0 3px rgba(194,9,10,0.6)";
    setTimeout(() => { form.style.boxShadow = ""; }, 1200);
  }
};

/* ── Association Logos Strip ── */
const assoLogos = [
  { src: aiu,  alt: "AIU"  },
  { src: icar, alt: "ICAR" },
  { src: naac, alt: "NAAC" },
  { src: ncte, alt: "NCTE" },
  { src: pci,  alt: "PCI"  },
  { src: ugc,  alt: "UGC"  },
];

function AssociationLogos() {
  const { isMobile, isTablet } = useBreakpoint();
  const isSmall = isMobile || isTablet;

  return (
    <section style={{
      background: "#fff",
      borderTop: "1px solid #f0f0f0",
      borderBottom: "1px solid #f0f0f0",
      padding: isMobile ? "24px 16px" : isTablet ? "28px 20px" : "28px 24px",
    }}>
      <div style={{
        maxWidth: 1280,
        margin: "0 auto",
        display: "flex",
        flexDirection: isSmall ? "column" : "row",
        alignItems: "center",
        justifyContent: "center",
        gap: isSmall ? 20 : 0,
      }}>
        {/* Label */}
        <Reveal type="fade">
          <div style={{
            fontFamily: MONTSERRAT,
            fontSize: isMobile ? "0.78rem" : "0.88rem",
            lineHeight: 1.7,
            color: "#222",
            textAlign: isSmall ? "center" : "left",
            whiteSpace: isSmall ? "normal" : "nowrap",
            paddingRight: isSmall ? 0 : 32,
            flexShrink: 0,
          }}>
            <span style={{ fontWeight: 700 }}>Accreditations</span> That Build Trust.<br />
            <span style={{ fontWeight: 700 }}>Recognitions</span> That Build Futures.
          </div>
        </Reveal>

        {/* Divider — horizontal on mobile, vertical on desktop */}
        {isSmall ? (
          <div style={{ width: 60, height: 1, background: "#ccc" }} />
        ) : (
          <div style={{ width: 1, height: 56, background: "#ccc", flexShrink: 0, marginRight: 40 }} />
        )}

        {/* Logos */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: isMobile ? 20 : isTablet ? 28 : 36,
          flexWrap: "wrap",
        }}>
          {assoLogos.map((logo, i) => (
            <Reveal key={i} delay={`delay-${(i + 1) * 100}`} type="scale">
              <img
                src={logo.src}
                alt={logo.alt}
                style={{
                  height: isMobile ? 48 : isTablet ? 60 : 72,
                  maxWidth: isMobile ? 72 : isTablet ? 90 : 110,
                  objectFit: "contain",
                  opacity: 0.85,
                  transition: "opacity 0.3s, transform 0.3s",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.opacity = "1";
                  e.currentTarget.style.transform = "scale(1.08)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.opacity = "0.85";
                  e.currentTarget.style.transform = "scale(1)";
                }}
                loading="lazy"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Feature Banner ── */
function FeatureBanner() {
  const { isMobile, isTablet } = useBreakpoint();
  const isSmall = isMobile || isTablet;

  return (
    <section style={{
      position: "relative",
      overflow: "hidden",
      height: isMobile ? "auto" : isTablet ? 520 : 460,
      minHeight: isMobile ? 480 : "auto",
    }}>
      <img
        src={vfxbg}
        alt="VFX Studio"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: isMobile ? "70% center" : "center",
          display: "block",
          position: isMobile ? "absolute" : "relative",
          inset: isMobile ? 0 : "auto",
        }}
        loading="lazy"
      />
      <div style={{
        position: "absolute",
        inset: 0,
        background: isMobile
          ? "linear-gradient(120deg,rgba(10,24,64,0.96) 0%,rgba(10,24,64,0.90) 60%,rgba(10,24,64,0.75) 100%)"
          : "linear-gradient(120deg,rgba(10,24,64,0.93) 0%,rgba(10,24,64,0.75) 55%,rgba(10,24,64,0.4) 100%)",
      }} />
      <div style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        padding: isMobile ? "48px 0" : 0,
      }}>
        <div style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: isMobile ? "0 20px" : "0 24px",
          width: "100%",
          boxSizing: "border-box",
        }}>
          <Reveal type="slide-left">
            <p style={{
              fontFamily: MONTSERRAT,
              color: "#c2090a",
              fontSize: isMobile ? "0.68rem" : "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              marginBottom: isMobile ? 14 : 20,
            }}>
              The Program
            </p>
            <h2 style={{
              fontFamily: MONTSERRAT,
              fontSize: isMobile ? "2rem" : isTablet ? "2.6rem" : "clamp(2rem,5vw,3.8rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: isMobile ? 16 : 24,
              background: "linear-gradient(135deg, #fff 0%, #c2090a 50%, #fff 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "shimmer 4s linear infinite",
            }}>
              Where Imagination<br />Becomes Reality
            </h2>
            <p style={{
              fontFamily: MONTSERRAT,
              color: "rgba(255,255,255,0.72)",
              fontSize: isMobile ? "0.88rem" : "1.05rem",
              lineHeight: 1.78,
              maxWidth: 520,
              marginBottom: isMobile ? 20 : 32,
            }}>
              Our programs are built to replicate studio pipelines - from script to screen.
            </p>
            <div style={{
              display: "flex",
              gap: isMobile ? 8 : 12,
              flexWrap: "wrap",
              marginBottom: isMobile ? 20 : 28,
            }}>
              {["Films","OTT","Web Series","Media","Animation Studio","Design Studio","Gaming","Advertising"].map(tag => (
                <span key={tag} style={{
                  fontFamily: MONTSERRAT,
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 20,
                  padding: isMobile ? "5px 12px" : "7px 16px",
                  color: "rgba(255,255,255,0.85)",
                  fontSize: isMobile ? "0.7rem" : "0.8rem",
                  fontWeight: 600,
                }}>
                  {tag}
                </span>
              ))}
            </div>
            <button
              style={{
                fontFamily: MONTSERRAT,
                background: "#c2090a",
                color: "#fff",
                border: "none",
                padding: isMobile ? "11px 24px" : "13px 30px",
                borderRadius: 8,
                fontSize: isMobile ? "0.85rem" : "0.9rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
              onClick={scrollToForm}
            >
              Apply Now →
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const { isMobile, isTablet } = useBreakpoint();

  useEffect(() => {
    injectStyles();
    if (!document.getElementById('montserrat-font')) {
      const link = document.createElement('link');
      link.id = 'montserrat-font';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap';
      document.head.appendChild(link);
    }
    // Reset body margin/padding that causes page-level gaps
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.overflowX = "hidden";
  }, []);

  // Hero uses clipPath polygon cutting ~7% on desktop, ~3% on mobile
  // Pull content up exactly that amount to close the visual gap
  const heroClipOffset = isMobile ? -24 : isTablet ? -40 : -56;

  return (
    <div style={{ fontFamily: MONTSERRAT, background:"#fff", minHeight:"100vh", margin:0, padding:0, overflowX:"hidden" }}>
      <Navbar />
      <Hero />
      <MarqueeBar />
      <AssociationLogos />
      <WhyChoose />
      <FeatureBanner />
      <ProgramOverview />
      <Curriculum />
      <Careers />
      <Gallery />
      <Footer />
      <ScrollToTop />
    </div>
  );
}