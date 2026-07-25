import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './NarrativeBeat.css';

gsap.registerPlugin(ScrollTrigger);

export default function NarrativeBeat({ 
  id,
  alignment = 'center', 
  headline, 
  subtitle, 
  supporting, 
  techLabels = [],
  cta = null
}) {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const headlineRef = useRef(null);

  useEffect(() => {
    // Create a unified timeline to prevent GSAP property conflicts
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        end: "bottom 30%",
        scrub: true,
      }
    });

    // Fade in container smoothly
    tl.fromTo(textRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" })
      .to(textRef.current, { opacity: 1, duration: 3 }) // Stay visible while scrolling through
      .to(textRef.current, { opacity: 0, y: -50, duration: 1, ease: "power2.in" });
      
    return () => {
      tl.kill(); // Cleanup
    };
  }, []);

  return (
    <section ref={sectionRef} id={id} className="narrative-beat">
      <div ref={textRef} className={`text-content align-${alignment}`}>
        <h2 className="headline text-gradient">{headline}</h2>
        {subtitle && <h3 className="subtitle">{subtitle}</h3>}
        {supporting && (
          <div className="supporting-text">
            {Array.isArray(supporting) ? (
              supporting.map((text, idx) => <p key={idx}>{text}</p>)
            ) : (
              <p>{supporting}</p>
            )}
          </div>
        )}
        
        {techLabels.length > 0 && (
          <div className="tech-labels">
            {techLabels.map((label, idx) => (
              <div key={idx} className="tech-label-item">
                <span className="line"></span>
                <span className="tech-label">{label}</span>
              </div>
            ))}
          </div>
        )}

        {cta && (
          <div className="cta-container">
            <a href={cta.primaryLink} className="btn-primary">{cta.primaryText}</a>
            {cta.secondaryText && (
              <a href={cta.secondaryLink} className="btn-secondary">{cta.secondaryText}</a>
            )}
            {cta.micro && <p className="micro-copy">{cta.micro}</p>}
          </div>
        )}
      </div>
    </section>
  );
}
