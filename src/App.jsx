import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import CanvasSequence from './components/CanvasSequence'
import NarrativeBeat from './components/NarrativeBeat'
import HeroSection from './components/HeroSection'
import ProjectsGrid from './components/ProjectsGrid'
import SkillsMarquee from './components/SkillsMarquee'
import AboutProfile from './components/AboutProfile'
import ExperienceTimeline from './components/ExperienceTimeline'
import PremiumFooter from './components/PremiumFooter'
import Lenis from '@studio-freight/lenis'
import './App.css'

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPx = document.documentElement.scrollTop;
      const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (scrollPx / winHeightPx) * 100;
      setScrollProgress(scrolled);
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      wheelMultiplier: 1.2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Navbar />
      <CanvasSequence />
      
      <main className="content-layer scroll-container">
        
        {/* Custom Dedicated Hero Section */}
        <HeroSection />

        {/* Act II - The Abstract (18-35%) */}
        <NarrativeBeat 
          id="engineering"
          alignment="left"
          headline="Every system. Understood."
          supporting={[
            "From thermodynamics to tolerance analysis — every component serves a purpose.",
            "14+ components. Zero compromises. Full mechanical clarity."
          ]}
          techLabels={["Crankshaft", "Dual Carburettors", "Copper Oil Line"]}
        />

        {/* Act III - The Convergence (35-52%) */}
        <NarrativeBeat 
          id="process"
          alignment="right"
          headline="Complex problems. Elegant solutions."
          supporting={[
            "Systems thinking applied from concept to prototype.",
            "Rapid iteration cycles backed by precision CAD and FEA analysis.",
            "Every design decision driven by data, refined by instinct."
          ]}
          techLabels={["Cooling Fins", "Exhaust Header"]}
        />

        {/* Dynamic Marquee injected here */}
        <SkillsMarquee />

        {/* About Profile Section (Replaces Act IV) */}
        <AboutProfile />

        {/* Projects Grid injected into the flow */}
        <ProjectsGrid />

        {/* Experience Timeline injected here */}
        <ExperienceTimeline />

        {/* Act V - Ignition (68-82%) */}
        <NarrativeBeat 
          id="ignition"
          alignment="left"
          headline="Ideas that ignite."
          supporting={[
            "Engineering is not just analysis — it is the moment an idea becomes real, heat and fire and function combined.",
            "I bring mechanical systems to life — from simulation to the sound of an engine turning over for the first time."
          ]}
        />

        {/* Act VI - The Reveal (82-100%) */}
        <NarrativeBeat 
          id="contact"
          alignment="center"
          headline="The full picture."
          subtitle="Hrushikesh Rathod — Mechanical Engineer. Designer. Problem Solver."
          cta={{
            primaryText: "View My Projects →",
            primaryLink: "#work",
            secondaryText: "Download Resume",
            secondaryLink: "#",
            micro: "Available for full-time roles, freelance projects, and engineering consultancy."
          }}
        />
      </main>
      
      {/* Footer outside the main scroll container so it just sits at the bottom */}
      <PremiumFooter />

      <div className="scroll-progress">
        <div 
          className="scroll-dot" 
          style={{ top: `${scrollProgress}%` }}
        ></div>
      </div>
    </>
  )
}

export default App
