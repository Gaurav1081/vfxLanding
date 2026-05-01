import { useEffect, useState } from "react";
import { Reveal } from "../utils";

const topics = [
  "Fundamentals of Drawing and Design",
  "2D Animation & 3D Animation",
  "Character Design & Development",
  "Modeling, Texturing & Lighting",
  "Rigging & Animation",
  "Compositing & Visual Effects",
  "Chroma Keying & Live Action Integration",
  "Editing & Final Output",
  "Studio Internship",
  "Portfolio and Showreel Creation",
];

const MONTSERRAT = '"Montserrat", sans-serif';

export default function Curriculum() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < 480);
      setIsTablet(window.innerWidth >= 480 && window.innerWidth < 768);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const isSmall = isMobile || isTablet;

  return (
    <section style={{ background: "#000000", padding: isMobile ? "60px 16px" : isTablet ? "80px 20px" : "100px 24px" }} id="curriculum">
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <Reveal style={{ marginBottom: isSmall ? 32 : 56 }}>
          <div style={{
            display: "flex",
            alignItems: isSmall ? "flex-start" : "flex-end",
            justifyContent: "space-between",
            flexDirection: isSmall ? "column" : "row",
            gap: isSmall ? 12 : 20,
            borderBottom: "1px solid rgba(255,255,255,0.07)",
            paddingBottom: isSmall ? 24 : 40,
          }}>
            <div>
              <span className="section-tag" style={{ fontFamily: MONTSERRAT }}>Academic Curriculum</span>
              <h2 style={{
                fontFamily: MONTSERRAT,
                color: "#fff",
                fontSize: isMobile ? "1.8rem" : isTablet ? "2.2rem" : "clamp(2rem,4vw,3rem)",
                fontWeight: 700,
                lineHeight: 1.15,
                marginTop: 8,
              }}>
                What You Will Learn
              </h2>
            </div>
            <p style={{
              fontFamily: MONTSERRAT,
              color: "rgba(255,255,255,0.45)",
              fontSize: isMobile ? "0.82rem" : "0.95rem",
              maxWidth: isSmall ? "100%" : 360,
              lineHeight: 1.75,
            }}>
              Comprehensive training across every dimension of professional animation & VFX production.
            </p>
          </div>
        </Reveal>

        {/* Topics grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(2,1fr)",
          gap: isMobile ? 10 : 12,
          marginBottom: isSmall ? 40 : 64,
        }}>
          {topics.map((topic, i) => (
            <Reveal key={i} delay={`delay-${Math.min((i % 2 + 1) * 100, 300)}`}>
              <div
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 10,
                  padding: isMobile ? "14px 16px" : "18px 22px",
                  display: "flex",
                  alignItems: "center",
                  gap: isMobile ? 12 : 16,
                  transition: "background 0.25s, border-color 0.25s, transform 0.25s",
                  cursor: "default",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "rgba(194,9,10,0.1)";
                  e.currentTarget.style.borderColor = "rgba(194,9,10,0.35)";
                  e.currentTarget.style.transform = "translateX(6px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                <div style={{
                  minWidth: isMobile ? 32 : 38,
                  height: isMobile ? 32 : 38,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg,#9b0c0a,#c2090a)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: "0 4px 14px rgba(194,9,10,0.35)",
                }}>
                  <span style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: isMobile ? "0.62rem" : "0.7rem", fontWeight: 700 }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <span style={{
                  fontFamily: MONTSERRAT,
                  color: "rgba(255,255,255,0.85)",
                  fontSize: isMobile ? "0.82rem" : "0.92rem",
                  lineHeight: 1.45,
                }}>
                  {topic}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}