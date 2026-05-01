import { useState, useEffect } from "react";
import ccaLogo from "../assets/CCA LOgo.webp";
import sanskritiLogo from "../assets/SU Logo.jpg";

const MONTSERRAT = '"Montserrat", sans-serif';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const checkSize = () => {
      setIsMobile(window.innerWidth < 480);
      setIsTablet(window.innerWidth >= 480 && window.innerWidth < 768);
    };
    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  const isSmall = isMobile || isTablet;

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 999,
      background: scrolled ? "rgba(10,24,80,0.98)" : "#0f2070",
      boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.4)" : "none",
      borderBottom: "2px solid #9b0c0a",
      transition: "background 0.3s, box-shadow 0.3s",
    }}>
      <div style={{
        maxWidth: 1400,
        margin: "0 auto",
        padding: isMobile ? "0 12px" : isTablet ? "0 20px" : "0 32px",
        height: isMobile ? 56 : 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: isMobile ? 8 : 12,
      }}>

        {/* LEFT: Sanskriti logo */}
        <a
          href="https://www.sanskriti.edu.in/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            textDecoration: "none", opacity: 1, transition: "opacity 0.2s",
            flexShrink: 0,
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >
          <img
            src={sanskritiLogo}
            alt="Sanskriti University"
            style={{
              height: isMobile ? 36 : isTablet ? 40 : 46,
              width: "auto",
              objectFit: "contain",
            }}
            onError={e => {
              e.currentTarget.style.display = "none";
              e.currentTarget.nextSibling.style.display = "flex";
            }}
          />
          {/* Fallback */}
          <div style={{ display: "none", alignItems: "center", gap: 8 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 6,
              border: "1.5px solid rgba(255,255,255,0.5)",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <span style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: "0.85rem", fontWeight: 700 }}>SU</span>
            </div>
            {!isMobile && (
              <div>
                <div style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: "0.82rem", fontWeight: 700, letterSpacing: "0.12em", lineHeight: 1 }}>SANSKRITI</div>
                <div style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: "0.82rem", fontWeight: 700, letterSpacing: "0.12em", lineHeight: 1 }}>UNIVERSITY</div>
                <div style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.4)", fontSize: "0.52rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>For Excellence in Life</div>
              </div>
            )}
          </div>
        </a>

        {/* RIGHT: Association + CCA logo + Call button */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: isMobile ? 6 : isTablet ? 10 : 16,
          minWidth: 0,
        }}>

          {/* "In Association With" + CCA logo */}
          <div style={{ display: "flex", alignItems: "center", gap: isMobile ? 6 : 12 }}>
            {!isMobile && (
              <div style={{
                fontFamily: MONTSERRAT,
                color: "rgba(255,255,255,0.45)",
                fontSize: isTablet ? "0.48rem" : "0.52rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                textAlign: "right",
                lineHeight: 1.5,
                whiteSpace: "nowrap",
              }}>
                In Association With
              </div>
            )}
            {!isMobile && (
              <div style={{ width: 1, height: 38, background: "rgba(255,255,255,0.2)", flexShrink: 0 }} />
            )}
            <a
              href="https://cosmoscreativeacademy.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center",
                textDecoration: "none", opacity: 1, transition: "opacity 0.2s",
                flexShrink: 0,
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              <img
                src={ccaLogo}
                alt="Cosmos Creative Academy"
                style={{
                  height: isMobile ? 80 : isTablet ? 55 : 120,
                  width: "auto",
                  objectFit: "contain",
                }}
              />
            </a>
          </div>

          {/* Divider */}
          <div style={{ width: 1, height: 38, background: "rgba(255,255,255,0.2)", flexShrink: 0 }} />

          {/* Call button */}
          <a
            href="tel:+919358512345"
            style={{
              background: "#c2090a",
              color: "#fff",
              borderRadius: 30,
              padding: isMobile ? "7px 10px" : isTablet ? "8px 14px" : "9px 20px",
              fontFamily: MONTSERRAT,
              fontWeight: 600,
              fontSize: isMobile ? "0.65rem" : isTablet ? "0.72rem" : "0.8rem",
              cursor: "pointer",
              textDecoration: "none",
              letterSpacing: "0.04em",
              display: "flex",
              alignItems: "center",
              gap: isMobile ? 4 : 6,
              boxShadow: "0 4px 16px rgba(194,9,10,0.4)",
              transition: "transform 0.2s, box-shadow 0.2s",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-1px)";
              e.currentTarget.style.boxShadow = "0 6px 20px rgba(194,9,10,0.6)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "";
              e.currentTarget.style.boxShadow = "0 4px 16px rgba(194,9,10,0.4)";
            }}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
            </svg>
            {isMobile ? "Call Us" : "Call : +91-9358-512345"}
          </a>
        </div>
      </div>
    </nav>
  );
}