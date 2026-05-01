import { useState, useEffect } from "react";
import { Reveal } from "../utils";

import img1  from "../assets/campus/img1.png";
import img2  from "../assets/campus/img2.png";
import img3  from "../assets/campus/img3.png";
import img4  from "../assets/campus/img4.png";
import img5  from "../assets/campus/img5.png";
import img6  from "../assets/campus/img6.png";
import img7  from "../assets/campus/img7.png";
import img8  from "../assets/campus/img8.png";
import img9  from "../assets/campus/img9.png";
import img10 from "../assets/campus/img10.png";
import img11 from "../assets/campus/img11.png";

import vid1 from "../assets/studentwork/1.mp4";
import vid2 from "../assets/studentwork/2.mp4";
import sw3  from "../assets/studentwork/3.jpg";
import vid4 from "../assets/studentwork/4.mp4";
import vid5 from "../assets/studentwork/5.mp4";
import sw6  from "../assets/studentwork/6.png";
import sw7  from "../assets/studentwork/7.jpg";

const topRowImages    = [img1, img2, img3, img4, img5];
const bottomRowImages = [img6, img7, img8, img9, img10, img11];

const portfolioItems = [
  { label: "Asset Design",          cat: "3D Animation",        type: "video", src: vid1 },
  { label: "Product Advertisement", cat: "Motion Graphics",     type: "video", src: vid2 },
  { label: "Character Design",      cat: "3D Character Design", type: "img",   src: sw3  },
  { label: "Animation",             cat: "2D Animation",        type: "video", src: vid4 },
  { label: "Motion Movie Poster",   cat: "Final Output",        type: "video", src: vid5 },
  { label: "Student Poster",        cat: "Concept & Design",    type: "img",   src: sw6, vertical: true },
  { label: "Poster Design",         cat: "Portfolio",           type: "img",   src: sw7, vertical: true },
];

const MONTSERRAT = '"Montserrat", sans-serif';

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

/* ── Marquee Row ── */
function MarqueeRow({ images, animation, marginBottom = 16, isMobile }) {
  const items = [...images, ...images, ...images];
  return (
    <div style={{ overflow: "hidden", marginBottom }}>
      <div style={{ display: "flex", width: "max-content", animation, gap: isMobile ? 10 : 16, padding: "0 8px" }}>
        {items.map((img, i) => (
          <div
            key={i}
            style={{
              flexShrink: 0,
              borderRadius: isMobile ? 8 : 12,
              overflow: "hidden",
              width: isMobile ? 180 : 280,
              height: isMobile ? 120 : 180,
              transition: "transform 0.4s, box-shadow 0.4s",
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04) translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(194,9,10,0.3)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
          >
            <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Portfolio Card ── */
const PCard = ({ item }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{ position: "relative", overflow: "hidden", borderRadius: 16, cursor: "pointer", width: "100%", height: "100%" }}
      onMouseEnter={e => { setHovered(true);  const o = e.currentTarget.querySelector(".plab"); if (o) o.style.opacity = "1"; }}
      onMouseLeave={e => { setHovered(false); const o = e.currentTarget.querySelector(".plab"); if (o) o.style.opacity = "0"; }}
    >
      {item.type === "video" ? (
        <video
          src={item.src} autoPlay muted loop playsInline preload="auto"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.6s ease", transform: hovered ? "scale(1.04)" : "scale(1)" }}
        />
      ) : (
        <img
          src={item.src} alt={item.label} loading="lazy"
          style={{
            width: "100%", height: "100%",
            objectFit: item.vertical ? "contain" : "cover",
            objectPosition: "center", display: "block",
            background: item.vertical ? "#111" : "transparent",
            transition: "transform 0.6s ease",
            transform: hovered ? "scale(1.05)" : "scale(1)",
          }}
        />
      )}
      <div className="plab" style={{ position: "absolute", inset: 0, display: "flex", alignItems: "flex-end", padding: 20, background: "linear-gradient(to top,rgba(10,20,60,0.92) 0%,transparent 55%)", opacity: 0, transition: "opacity 0.38s ease" }}>
        <div>
          <p style={{ fontFamily: MONTSERRAT, color: "#c2090a", fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 4 }}>{item.cat}</p>
          <p style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: "1rem", fontWeight: 700 }}>{item.label}</p>
        </div>
      </div>
    </div>
  );
};

export default function Gallery() {
  const { isMobile, isTablet } = useBreakpoint();
  const isSmall = isMobile || isTablet;

  return (
    <>
      {/* ── Scrolling Campus Strip ── */}
      <section style={{ background: "#0a0a0a", padding: isMobile ? "52px 0" : "80px 0", overflow: "hidden" }} id="gallery">
        <div style={{ maxWidth: 1280, margin: "0 auto 24px", padding: isMobile ? "0 16px" : "0 24px" }}>
          <Reveal style={{ textAlign: "center" }}>
            <span className="section-tag" style={{ fontFamily: MONTSERRAT }}>Our Campus</span>
            <h2 style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: isMobile ? "1.4rem" : "clamp(1.6rem,3vw,2.4rem)", fontWeight: 700 }}>
              A Glimpse Into Our World
            </h2>
          </Reveal>
        </div>

        <MarqueeRow images={topRowImages} animation="marquee 22s linear infinite" marginBottom={isMobile ? 10 : 16} isMobile={isMobile} />
        <MarqueeRow images={bottomRowImages} animation="marquee 30s linear infinite reverse" marginBottom={0} isMobile={isMobile} />
      </section>

      {/* ── Student Portfolio ── */}
      <section style={{ background: "#0d0d0d", padding: isMobile ? "60px 16px" : isTablet ? "80px 20px" : "100px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <Reveal style={{ marginBottom: isSmall ? 32 : 56 }}>
            <div style={{
              display: "flex",
              flexDirection: isSmall ? "column" : "row",
              alignItems: isSmall ? "flex-start" : "flex-end",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: isSmall ? 10 : 20,
            }}>
              <div>
                <span className="section-tag" style={{ fontFamily: MONTSERRAT }}>Student Work From CCA</span>
                <h2 style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: isMobile ? "1.6rem" : isTablet ? "2rem" : "clamp(2rem,4vw,3rem)", fontWeight: 700, lineHeight: 1.15 }}>
                  Student Showcase &amp;<br />Animation Portfolio
                </h2>
              </div>
              <p style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.4)", fontSize: isMobile ? "0.8rem" : "0.9rem", maxWidth: isSmall ? "100%" : 340, lineHeight: 1.7 }}>
                A glimpse into the creative work produced by our talented students across semesters.
              </p>
            </div>
          </Reveal>

          {/* Portfolio grid — responsive layouts */}
          {isMobile ? (
            /* Mobile: single column stack */
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {portfolioItems.map((item, i) => (
                <div key={i} style={{ height: item.vertical ? 280 : 220 }}>
                  <PCard item={item} />
                </div>
              ))}
            </div>
          ) : isTablet ? (
            /* Tablet: 2-column grid, equal rows */
            <>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
                <div style={{ height: 220 }}><PCard item={portfolioItems[0]} /></div>
                <div style={{ height: 220 }}><PCard item={portfolioItems[1]} /></div>
                <div style={{ height: 220 }}><PCard item={portfolioItems[2]} /></div>
                <div style={{ height: 220 }}><PCard item={portfolioItems[3]} /></div>
                <div style={{ height: 220 }}><PCard item={portfolioItems[4]} /></div>
                <div style={{ height: 220 }}><PCard item={portfolioItems[5]} /></div>
              </div>
              <div style={{ height: 220 }}><PCard item={portfolioItems[6]} /></div>
            </>
          ) : (
            /* Desktop: original complex grid */
            <>
              <div style={{
                display: "grid",
                gridTemplateColumns: "1.2fr 1.2fr 0.8fr 0.8fr",
                gridTemplateRows: "260px 260px",
                gap: 12,
                marginBottom: 12,
              }}>
                <div style={{ gridColumn: "1/2", gridRow: "1/3" }}><PCard item={portfolioItems[0]} /></div>
                <div style={{ gridColumn: "2/3", gridRow: "1/2" }}><PCard item={portfolioItems[1]} /></div>
                <div style={{ gridColumn: "2/3", gridRow: "2/3" }}><PCard item={portfolioItems[2]} /></div>
                <div style={{ gridColumn: "3/4", gridRow: "1/3" }}><PCard item={portfolioItems[5]} /></div>
                <div style={{ gridColumn: "4/5", gridRow: "1/3" }}><PCard item={portfolioItems[6]} /></div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div style={{ height: 300 }}><PCard item={portfolioItems[3]} /></div>
                <div style={{ height: 300 }}><PCard item={portfolioItems[4]} /></div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}