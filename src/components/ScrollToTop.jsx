import { useState, useEffect } from "react";

export default function ScrollToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={{
        position: "fixed", bottom: 32, right: 28, zIndex: 991,
        width: 46, height: 46, borderRadius: "50%",
        background: "linear-gradient(135deg,#9b0c0a,#c2090a)",
        border: "none",
        boxShadow: "0 6px 20px rgba(194,9,10,0.5)",
        cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0) scale(1)" : "translateY(16px) scale(0.7)",
        transition: "opacity 0.3s ease, transform 0.35s cubic-bezier(0.34,1.56,0.64,1)",
        pointerEvents: show ? "auto" : "none",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px) scale(1.08)"; e.currentTarget.style.boxShadow = "0 10px 28px rgba(194,9,10,0.65)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0) scale(1)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(194,9,10,0.5)"; }}
    >
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="18 15 12 9 6 15"/>
      </svg>
    </button>
  );
}