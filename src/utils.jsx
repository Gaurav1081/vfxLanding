import { useState, useEffect, useRef, memo, useCallback } from "react";

/* ─── Inject Global Styles ─────────────────────────────────────── */
export const injectStyles = () => {
  if (document.getElementById("vfx-global")) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Poppins:wght@300;400;500;600;700;800&display=swap";
  document.head.appendChild(link);

  const style = document.createElement("style");
  style.id = "vfx-global";
  style.textContent = `
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0a0e1a; }
    .cinzel { font-family: 'Cinzel', serif !important; }
    .poppins { font-family: 'Poppins', sans-serif !important; }

    @keyframes fadeUp {
      from { opacity:0; transform:translateY(50px); }
      to   { opacity:1; transform:translateY(0); }
    }
    @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
    @keyframes shimmer {
      0%   { background-position: -200% center; }
      100% { background-position:  200% center; }
    }
    @keyframes marquee {
      0%   { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    @keyframes scaleIn {
      from { opacity:0; transform:scale(0.92); }
      to   { opacity:1; transform:scale(1); }
    }
    @keyframes slideInLeft {
      from { opacity:0; transform:translateX(-60px); }
      to   { opacity:1; transform:translateX(0); }
    }
    @keyframes slideInRight {
      from { opacity:0; transform:translateX(60px); }
      to   { opacity:1; transform:translateX(0); }
    }
    @keyframes float {
      0%,100% { transform: translateY(0px); }
      50%      { transform: translateY(-12px); }
    }
    @keyframes pulseGlow {
      0%,100% { box-shadow: 0 0 20px rgba(194,9,10,0.3); }
      50%      { box-shadow: 0 0 40px rgba(194,9,10,0.7), 0 0 60px rgba(194,9,10,0.3); }
    }
    @keyframes countUp {
      from { opacity:0; transform: scale(0.5); }
      to   { opacity:1; transform: scale(1); }
    }
    @keyframes imageReveal {
      from { clip-path: inset(0 0 100% 0); opacity:0; }
      to   { clip-path: inset(0 0 0% 0); opacity:1; }
    }

    .anim-fade-up    { animation: fadeUp 0.8s ease forwards; }
    .anim-fade-in    { animation: fadeIn 0.8s ease forwards; }
    .anim-scale-in   { animation: scaleIn 0.7s ease forwards; }
    .anim-slide-left  { animation: slideInLeft 0.8s ease forwards; }
    .anim-slide-right { animation: slideInRight 0.8s ease forwards; }
    .anim-count-up   { animation: countUp 0.6s cubic-bezier(0.34,1.56,0.64,1) forwards; }
    .anim-img-reveal  { animation: imageReveal 1s cubic-bezier(0.77,0,0.18,1) forwards; }
    .delay-100 { animation-delay: 0.1s; }
    .delay-200 { animation-delay: 0.2s; }
    .delay-300 { animation-delay: 0.3s; }
    .delay-400 { animation-delay: 0.4s; }
    .delay-500 { animation-delay: 0.5s; }
    .delay-600 { animation-delay: 0.6s; }
    .opacity-0-init { opacity: 0; }

    .shimmer-text {
      background: linear-gradient(90deg, #fff 0%, #c2090a 40%, #fff 60%, #c2090a 100%);
      background-size: 200% auto;
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      animation: shimmer 4s linear infinite;
    }

    .marquee-track { animation: marquee 28s linear infinite; }
    .marquee-track:hover { animation-play-state: paused; }

    .card-hover { transition: transform 0.35s ease, box-shadow 0.35s ease; }
    .card-hover:hover { transform: translateY(-8px); box-shadow: 0 24px 60px rgba(194,9,10,0.25); }

    .btn-primary {
      background: #c2090a; color: #fff;
      font-family: 'Poppins', sans-serif; font-weight: 600;
      letter-spacing: 0.05em; border: 2px solid #c2090a;
      transition: background 0.3s, color 0.3s, transform 0.2s, box-shadow 0.3s;
    }
    .btn-primary:hover {
      background: transparent; color: #c2090a;
      transform: translateY(-2px); box-shadow: 0 8px 24px rgba(194,9,10,0.35);
    }

    .btn-outline {
      background: transparent; color: #fff;
      font-family: 'Poppins', sans-serif; font-weight: 600;
      letter-spacing: 0.05em; border: 2px solid rgba(255,255,255,0.5);
      transition: background 0.3s, color 0.3s, transform 0.2s;
    }
    .btn-outline:hover { background: #fff; color: #13296e; transform: translateY(-2px); }

    .nav-link {
      font-family: 'Poppins', sans-serif; font-weight: 500;
      color: rgba(255,255,255,0.85); text-decoration: none;
      font-size: 0.85rem; letter-spacing: 0.04em; transition: color 0.25s;
      position: relative;
    }
    .nav-link::after {
      content: ''; position: absolute; bottom: -4px; left: 0; right: 0;
      height: 2px; background: #c2090a; transform: scaleX(0);
      transition: transform 0.3s ease; transform-origin: center;
    }
    .nav-link:hover { color: #c2090a; }
    .nav-link:hover::after { transform: scaleX(1); }

    .section-tag {
      font-family: 'Poppins', sans-serif; font-size: 0.72rem; font-weight: 700;
      letter-spacing: 0.2em; text-transform: uppercase; color: #c2090a;
      display: inline-block; margin-bottom: 12px;
    }

    .glow-card-wrap { position: relative; border-radius: 16px; }
    .glow-card-wrap > *:not(.glow-overlay) { position: relative; z-index: 1; }

    .stat-item {
      text-align: center; padding: 28px 20px;
      border: 1px solid rgba(194,9,10,0.2);
      border-radius: 16px; backdrop-filter: blur(8px);
      background: rgba(255,255,255,0.03);
      transition: all 0.4s ease;
      position: relative; overflow: hidden;
    }
    .stat-item::before {
      content: ''; position: absolute; inset: 0;
      background: radial-gradient(circle at 50% 0%, rgba(194,9,10,0.15) 0%, transparent 60%);
      opacity: 0; transition: opacity 0.4s;
    }
    .stat-item:hover::before { opacity: 1; }
    .stat-item:hover { transform: translateY(-6px); border-color: rgba(194,9,10,0.5); }

    .program-badge {
      display: inline-flex; align-items: center; gap: 10px;
      background: rgba(194,9,10,0.12); border: 1px solid rgba(194,9,10,0.3);
      border-radius: 40px; padding: 8px 20px;
      font-family: 'Poppins', sans-serif; font-size: 0.78rem; font-weight: 600;
      letter-spacing: 0.12em; text-transform: uppercase; color: #fff; margin-bottom: 24px;
    }
    .program-badge .pulse-dot {
      width: 6px; height: 6px; border-radius: 50%; background: #c2090a;
      animation: pulseGlow 2s ease-in-out infinite;
    }

    .hf-input {
      font-family: 'Poppins', sans-serif; background: #f8f9fd;
      border: 1.5px solid #dde1ec; color: #1a1a2e;
      padding: 11px 14px 11px 40px; border-radius: 8px; font-size: 0.88rem;
      transition: border-color 0.3s, box-shadow 0.3s; outline: none; width: 100%;
    }
    .hf-input::placeholder { color: #9aa0b8; }
    .hf-input:focus { border-color: #c2090a; box-shadow: 0 0 0 3px rgba(194,9,10,0.1); background: #fff; }

    .hf-select {
      font-family: 'Poppins', sans-serif; background: #f8f9fd;
      border: 1.5px solid #dde1ec; color: #1a1a2e;
      padding: 11px 14px 11px 40px; border-radius: 8px; font-size: 0.88rem;
      transition: border-color 0.3s, box-shadow 0.3s; outline: none; width: 100%;
      -webkit-appearance: none; cursor: pointer;
    }
    .hf-select:focus { border-color: #c2090a; box-shadow: 0 0 0 3px rgba(194,9,10,0.1); }

    .hf-phone-wrap { position: relative; }
    .hf-phone-flag {
      position: absolute; left: 10px; top: 50%; transform: translateY(-50%);
      display: flex; align-items: center; gap: 4px;
      font-family: 'Poppins', sans-serif; font-size: 0.8rem; font-weight: 600; color: #444;
      pointer-events: none; z-index: 1;
    }
    .hf-phone-input {
      font-family: 'Poppins', sans-serif; background: #f8f9fd;
      border: 1.5px solid #dde1ec; color: #1a1a2e;
      padding: 11px 14px 11px 74px; border-radius: 8px; font-size: 0.88rem;
      transition: border-color 0.3s, box-shadow 0.3s; outline: none; width: 100%;
    }
    .hf-phone-input::placeholder { color: #9aa0b8; }
    .hf-phone-input:focus { border-color: #c2090a; box-shadow: 0 0 0 3px rgba(194,9,10,0.1); background: #fff; }

    .hf-icon-wrap {
      position: absolute; left: 12px; top: 50%; transform: translateY(-50%);
      color: #9b0c0a; pointer-events: none; display: flex; align-items: center;
    }
    .hf-field { position: relative; }
    .hf-checkbox { accent-color: #c2090a; width: 15px; height: 15px; cursor: pointer; flex-shrink: 0; margin-top: 2px; }

    .gallery-strip-item {
      flex-shrink: 0; border-radius: 12px; overflow: hidden;
      transition: transform 0.4s ease, box-shadow 0.4s ease;
    }
    .gallery-strip-item:hover { transform: scale(1.04) translateY(-4px); box-shadow: 0 20px 40px rgba(194,9,10,0.3); }

    .sticky-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 999; transition: box-shadow 0.3s, background 0.3s; }

    .form-input {
      font-family: 'Poppins', sans-serif; background: rgba(255,255,255,0.06);
      border: 1.5px solid rgba(255,255,255,0.2); color: #fff;
      padding: 12px 16px; border-radius: 8px; font-size: 0.9rem;
      transition: border-color 0.3s, background 0.3s; outline: none; width: 100%;
    }
    .form-input::placeholder { color: rgba(255,255,255,0.4); }
    .form-input:focus { border-color: #c2090a; background: rgba(255,255,255,0.1); }

    .form-select {
      font-family: 'Poppins', sans-serif; background: rgba(255,255,255,0.06);
      border: 1.5px solid rgba(255,255,255,0.2); color: rgba(255,255,255,0.7);
      padding: 12px 16px; border-radius: 8px; font-size: 0.9rem;
      transition: border-color 0.3s; outline: none; width: 100%; -webkit-appearance: none;
    }
    .form-select:focus { border-color: #c2090a; color: #fff; }
    .form-select option { background: #13296e; color: #fff; }

    .form-label {
      font-family: 'Poppins', sans-serif; font-size: 0.78rem; font-weight: 500;
      letter-spacing: 0.08em; color: rgba(255,255,255,0.6); text-transform: uppercase;
      margin-bottom: 6px; display: block;
    }

    @media (max-width: 1024px) {
      .hero-grid { grid-template-columns: 1fr !important; }
      .hero-form-col { width: 100% !important; max-width: 520px; margin: 0 auto; }
    }
    @media (max-width: 640px) {
      .hero-title { font-size: clamp(2rem, 8vw, 3.5rem) !important; }
      .section-title { font-size: clamp(1.6rem, 6vw, 2.5rem) !important; }
    }
  `;
  document.head.appendChild(style);
};

/* ─── useInView ─────────────────────────────────────────────────── */
export const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
};

/* ─── Reveal ─────────────────────────────────────────────────────── */
export const Reveal = ({ children, className = "", delay = "", type = "fade-up", style = {} }) => {
  const [ref, visible] = useInView();
  const animClass =
    type === "slide-left"  ? "anim-slide-left"  :
    type === "slide-right" ? "anim-slide-right" :
    type === "scale"       ? "anim-scale-in"    :
    type === "img"         ? "anim-img-reveal"  :
    "anim-fade-up";
  return (
    <div ref={ref} className={`${className} opacity-0-init ${visible ? `${animClass} ${delay}` : ""}`} style={style}>
      {children}
    </div>
  );
};

/* ─── GlowingEffect ─────────────────────────────────────────────── */
export const GlowingEffect = memo(({
  blur = 0, inactiveZone = 0.7, proximity = 0, spread = 20,
  glow = false, movementDuration = 2, borderWidth = 1, disabled = true,
  colors = ["#c2090a", "#ff2020", "#9b0c0a"],
}) => {
  const containerRef = useRef(null);
  const lastPosition = useRef({ x: 0, y: 0 });
  const animationFrameRef = useRef(0);

  const handleMove = useCallback((e) => {
    if (!containerRef.current) return;
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    animationFrameRef.current = requestAnimationFrame(() => {
      const element = containerRef.current;
      if (!element) return;
      const { left, top, width, height } = element.getBoundingClientRect();
      const mouseX = e?.x ?? lastPosition.current.x;
      const mouseY = e?.y ?? lastPosition.current.y;
      if (e) lastPosition.current = { x: mouseX, y: mouseY };
      const center = [left + width * 0.5, top + height * 0.5];
      const distanceFromCenter = Math.hypot(mouseX - center[0], mouseY - center[1]);
      const inactiveRadius = 0.5 * Math.min(width, height) * inactiveZone;
      if (distanceFromCenter < inactiveRadius) { element.style.setProperty("--active", "0"); return; }
      const isActive = mouseX > left - proximity && mouseX < left + width + proximity &&
                       mouseY > top - proximity && mouseY < top + height + proximity;
      element.style.setProperty("--active", isActive ? "1" : "0");
      if (!isActive) return;
      const currentAngle = parseFloat(element.style.getPropertyValue("--start")) || 0;
      let targetAngle = (180 * Math.atan2(mouseY - center[1], mouseX - center[0])) / Math.PI + 90;
      const angleDiff = ((targetAngle - currentAngle + 180) % 360) - 180;
      const newAngle = currentAngle + angleDiff;
      let start = null;
      const duration = movementDuration * 1000;
      const animStep = (ts) => {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        element.style.setProperty("--start", String(currentAngle + (newAngle - currentAngle) * eased));
        if (progress < 1) requestAnimationFrame(animStep);
      };
      requestAnimationFrame(animStep);
    });
  }, [inactiveZone, proximity, movementDuration]);

  useEffect(() => {
    if (disabled) return;
    const handleScroll = () => handleMove();
    const handlePointerMove = (e) => handleMove(e);
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.body.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      window.removeEventListener("scroll", handleScroll);
      document.body.removeEventListener("pointermove", handlePointerMove);
    };
  }, [handleMove, disabled]);

  if (disabled) return null;

  const [c1, c2, c3] = colors;
  const gradient = `radial-gradient(circle, ${c1} 10%, transparent 20%),
    radial-gradient(circle at 40% 40%, ${c2} 5%, transparent 15%),
    radial-gradient(circle at 60% 60%, ${c1} 10%, transparent 20%),
    radial-gradient(circle at 40% 60%, ${c3} 10%, transparent 20%),
    repeating-conic-gradient(from 236.84deg at 50% 50%, ${c1} 0%, ${c2} 5%, ${c1} 10%, ${c3} 15%, ${c1} 20%)`;

  return (
    <div ref={containerRef} style={{
      pointerEvents: "none", position: "absolute", inset: 0,
      borderRadius: "inherit", opacity: glow ? 1 : 0,
      transition: "opacity 0.3s", filter: blur > 0 ? `blur(${blur}px)` : "none",
      "--blur": `${blur}px`, "--spread": spread, "--start": "0", "--active": "0",
      "--glowingeffect-border-width": `${borderWidth}px`, "--gradient": gradient,
    }}>
      <style>{`
        .glow-vfx::after {
          content: ''; border-radius: inherit; position: absolute;
          inset: calc(-1 * var(--glowingeffect-border-width));
          border: var(--glowingeffect-border-width) solid transparent;
          background: var(--gradient); background-attachment: fixed;
          opacity: var(--active); transition: opacity 0.3s;
          mask-clip: padding-box, border-box; mask-composite: exclude;
          -webkit-mask-clip: padding-box, border-box; -webkit-mask-composite: xor;
          mask-image: linear-gradient(transparent, transparent),
            conic-gradient(from calc((var(--start) - var(--spread)) * 1deg), transparent 0deg, white, transparent calc(var(--spread) * 2deg));
          -webkit-mask-image: linear-gradient(transparent, transparent),
            conic-gradient(from calc((var(--start) - var(--spread)) * 1deg), transparent 0deg, white, transparent calc(var(--spread) * 2deg));
        }
      `}</style>
      <div className="glow-vfx" style={{ borderRadius: "inherit", height: "100%" }} />
    </div>
  );
});

/* ─── Icon ───────────────────────────────────────────────────────── */
export const Icon = ({ name, size = 16, color = "currentColor", strokeWidth = 2 }) => {
  const icons = {
    user:       <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z"/>,
    mail:       <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/></>,
    phone:      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>,
    mappin:     <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></>,
    chevdown:   <polyline points="6 9 12 15 18 9"/>,
    layers:     <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>,
    briefcase:  <><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></>,
    award:      <><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></>,
    globe:      <><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></>,
    download:   <><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>,
    check:      <polyline points="20 6 9 17 4 12"/>,
    arrowright: <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>,
    star:       <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>,
    cpu:        <><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></>,
    graduation: <><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></>,
    calendar:   <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    building:   <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
    film:       <><rect x="2" y="2" width="20" height="20" rx="2"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="17" y1="7" x2="22" y2="7"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="2" y1="17" x2="7" y2="17"/></>,
    play:       <><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></>,
    monitor:    <><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></>,
    zap:        <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {icons[name] || null}
    </svg>
  );
};
