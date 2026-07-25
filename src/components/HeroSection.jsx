import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HeroSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const heroRef = useRef(null);

  useEffect(() => {
    // Fade out precisely when scrolling down, just like the NarrativeBeat did
    gsap.to(heroRef.current, {
      opacity: 0,
      y: -50,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });
  }, []);

  return (
    <section className="hero-section" id="hero" ref={heroRef}>
      <div className="hero-aura"></div>
      
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="hero-first">HRUSHIKESH</span>
          <span className="hero-last">RATHOD.</span>
        </h1>
        <p className="hero-subtitle">I engineer precision.</p>
      </div>

      <div className="scroll-indicator">
        <span className="scroll-text">Scroll to ignite</span>
        <div className="scroll-line">
          <div className="scroll-dot"></div>
        </div>
      </div>
    </section>
  );
}
