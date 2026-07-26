import './PremiumFooter.css';

export default function PremiumFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="premium-footer">
      <div className="footer-content">
        
        <div className="footer-top">
          <h2 className="footer-headline">Let's build<br/>something great.</h2>
          <a href="mailto:hello@example.com" className="footer-email">hello@example.com</a>
        </div>
        
        <div className="footer-bottom">
          <div className="social-links">
            <a href="https://www.linkedin.com/in/hrushikesh-rathod-613b59424?" className="social-link">LinkedIn</a>
            <a href="https://github.com/hrushikeshRathod-git" className="social-link">GitHub</a>
            <a href="#" className="social-link">Resume</a>
          </div>
          
          <button onClick={scrollToTop} className="back-to-top">
            Back to Top ↑
          </button>
        </div>
        
        <div className="footer-copyright">
          © {new Date().getFullYear()} Hrushikesh Rathod. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
