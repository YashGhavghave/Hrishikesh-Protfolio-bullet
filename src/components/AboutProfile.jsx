import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AboutProfile.css';

gsap.registerPlugin(ScrollTrigger);

export default function AboutProfile() {
  const sectionRef = useRef(null);
  
  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "top 40%",
          scrub: true,
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="about-profile-section" id="about">
      <div className="about-container">
        
        <div className="about-image-wrapper">
          <img src="/profile.jpg" alt="Hrushikesh Rathod Profile" className="about-image" />
          <div className="image-glow"></div>
        </div>

        <div className="about-content">
          <div className="status-badge">
            <span className="status-dot"></span>
            <span className="status-text">Available for work</span>
          </div>
          
          <h2 className="about-headline">Engineering<br/>the future.</h2>
          <p className="about-bio">
            I am a mechanical engineer specializing in structural design, thermal systems, and precision manufacturing. Based in India, I bridge the gap between theoretical physics and tangible products. 
          </p>
          <p className="about-bio">
            From the first generative sketch to the final physical assembly, my philosophy is simple: build things that look beautiful and perform flawlessly.
          </p>

          <a href="mailto:hello@example.com" className="btn-primary" style={{ marginTop: '2rem', display: 'inline-block' }}>
            Let's Talk
          </a>
        </div>

      </div>
    </section>
  );
}
