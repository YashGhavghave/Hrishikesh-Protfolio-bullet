import './SkillsMarquee.css';

export default function SkillsMarquee() {
  const skillsRow1 = [
    "SOLIDWORKS", "MATLAB", "FEA", "THERMODYNAMICS", 
    "AUTOCAD", "KINEMATICS"
  ];
  const skillsRow2 = [
    "PROTOTYPING", "FLUID DYNAMICS", "GENERATIVE DESIGN",
    "ROBOTICS", "THERMAL TESTING", "MANUFACTURING"
  ];
  
  // Duplicate arrays heavily for seamless infinite scrolling
  const dupRow1 = [...skillsRow1, ...skillsRow1, ...skillsRow1, ...skillsRow1, ...skillsRow1, ...skillsRow1];
  const dupRow2 = [...skillsRow2, ...skillsRow2, ...skillsRow2, ...skillsRow2, ...skillsRow2, ...skillsRow2];

  return (
    <section className="marquee-section">
      <div className="marquee-container">
        
        {/* Row 1: Hollow, scrolling Left */}
        <div className="marquee-content row-left">
          {dupRow1.map((skill, index) => (
            <div key={`r1-${index}`} className="marquee-item hollow">
              <span>{skill}</span>
              <span className="marquee-dot">•</span>
            </div>
          ))}
        </div>

        {/* Row 2: Solid, scrolling Right */}
        <div className="marquee-content row-right">
          {dupRow2.map((skill, index) => (
            <div key={`r2-${index}`} className="marquee-item solid">
              <span>{skill}</span>
              <span className="marquee-dot">•</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
