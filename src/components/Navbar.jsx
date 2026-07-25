import { useEffect, useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="nav-left">
          <span className="logo">Hrushikesh Rathod</span>
        </div>
        
        <div className="nav-center">
          <a href="#work" className="nav-link">Work</a>
          <a href="#engineering" className="nav-link">Engineering</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#process" className="nav-link">Process</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>
        
        <div className="nav-right">
          <a href="#projects" className="btn-primary">Hire Me</a>
        </div>
      </div>
    </nav>
  );
}
