import { useEffect, useState } from "react";

const items = [
  "2D ANIMATION","3D ANIMATION","VFX","CHARACTER DESIGN","MOTION GRAPHICS",
  "COMPOSITING","CHROMA KEYING","RIGGING","MODELING","PORTFOLIO",
  "2D ANIMATION","3D ANIMATION","VFX","CHARACTER DESIGN","MOTION GRAPHICS",
  "COMPOSITING","CHROMA KEYING","RIGGING","MODELING","PORTFOLIO",
];

const MONTSERRAT = '"Montserrat", sans-serif';

export default function MarqueeBar() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 480);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div style={{ background: "#c2090a", padding: isMobile ? "10px 0" : "13px 0", overflow: "hidden", position: "relative", zIndex: 10 }}>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 28s linear infinite;
          will-change: transform;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="marquee-track">
        {items.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: MONTSERRAT,
              color: "#fff",
              fontSize: isMobile ? "0.6rem" : "0.7rem",
              fontWeight: 600,
              letterSpacing: isMobile ? "0.15em" : "0.2em",
              whiteSpace: "nowrap",
              padding: isMobile ? "0 18px" : "0 28px",
              borderRight: "1px solid rgba(255,255,255,0.3)",
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}