import { Reveal, GlowingEffect } from "../utils";

const reasons = [
  { 
    title: "Industry-Ready Curriculum", 
    sub: "From Concept to Completion", 
    desc: "Our industry-aligned curriculum is designed to replicate real-world studio production pipelines, ensuring students gain end-to-end expertise. From concept development and storytelling to animation principles, VFX compositing, motion graphics, and final output delivery, every stage of the professional workflow is covered in depth." 
  },
  { 
    title: "Real-World Project Experience", 
    sub: "Projects & Showcases", 
    desc: "Students engage in assignments, projects, portfolio shoots, and studio showreel productions aligned with real industry briefs and timelines. Project simulates professional production environments, emphasizing creative problem-solving, collaboration and deadline-driven execution." 
  },
  { 
    title: "Skill-Focused Outcomes", 
    sub: "Career-First Approach", 
    desc: "Prepare for specialized roles as Animator, VFX Artist, Compositor, Motion Designer, Storyboard Artist, Character Designer, and more with a strong, industry-relevant portfolio built throughout the program." 
  },
];

const MONTSERRAT = '"Montserrat", sans-serif';

export default function WhyChoose() {
  return (
    <section style={{ background:"#fff", padding:"100px 24px" }} id="program">
      <div style={{ maxWidth:1280, margin:"0 auto" }}>
        
        <Reveal style={{ textAlign:"center", marginBottom:64 }}>
          <span className="section-tag" style={{ fontFamily: MONTSERRAT }}>Why Choose Us</span>
          <h2 style={{ 
            fontFamily: MONTSERRAT, 
            color:"#13296e", 
            fontSize:"clamp(1.8rem,4vw,2.8rem)", 
            fontWeight:700,
            lineHeight: 1.2
          }}>
            Our B.Des Animation<br />&amp; VFX Program
          </h2>
        </Reveal>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:32 }}>
          {reasons.map((item, i) => (
            <Reveal key={i} delay={`delay-${(i+1)*100}`}>
              <div className="glow-card-wrap" style={{ height:"100%" }}>
                <GlowingEffect 
                  spread={50} 
                  glow={true} 
                  disabled={false} 
                  proximity={80} 
                  inactiveZone={0.01} 
                  borderWidth={2} 
                  movementDuration={1.5} 
                  colors={["#c2090a","#ff4040","#9b0c0a"]} 
                />
                
                <div className="card-hover" style={{ 
                  background:"#13296e", 
                  borderRadius:16, 
                  padding:"40px 32px", 
                  height:"100%", 
                  position:"relative", 
                  overflow:"hidden", 
                  border:"1px solid rgba(194,9,10,0.2)" 
                }}>
                  {/* Decorative corner accent */}
                  <div style={{ position:"absolute", top:0, right:0, width:80, height:80, background:"rgba(194,9,10,0.08)", borderRadius:"0 16px 0 80px" }} />
                  
                  <h3 style={{ 
                    fontFamily: MONTSERRAT, 
                    color:"#fff", 
                    fontSize:"1.15rem", 
                    fontWeight:700, 
                    marginBottom:6 
                  }}>{item.title}</h3>
                  
                  <p style={{ 
                    fontFamily: MONTSERRAT, 
                    color:"#c2090a", 
                    fontSize:"0.74rem", 
                    fontWeight:700, 
                    letterSpacing:"0.12em", 
                    textTransform:"uppercase", 
                    marginBottom:16 
                  }}>{item.sub}</p>
                  
                  <p style={{ 
                    fontFamily: MONTSERRAT, 
                    color:"rgba(255,255,255,0.7)", 
                    fontSize:"0.92rem", 
                    lineHeight:1.7 
                  }}>{item.desc}</p>
                  
                  {/* Large background index number */}
                  <div style={{ 
                    position:"absolute", 
                    bottom:10, 
                    right:20, 
                    fontFamily: MONTSERRAT, 
                    fontSize:"5rem", 
                    fontWeight:900, 
                    color:"rgba(255,255,255,0.04)",
                    userSelect: "none",
                    pointerEvents: "none"
                  }}>
                    0{i+1}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}