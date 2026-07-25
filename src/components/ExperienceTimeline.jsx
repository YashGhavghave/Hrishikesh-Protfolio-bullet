import './ExperienceTimeline.css';

export default function ExperienceTimeline() {
  const experiences = [
    {
      id: 1,
      role: "Senior Mechanical Engineer",
      company: "Tesla Motors",
      time: "2023 - Present",
      desc: "Lead thermal management design for next-generation battery packs. Optimized fluid dynamics for cooling channels resulting in a 15% efficiency increase."
    },
    {
      id: 2,
      role: "Product Design Engineer",
      company: "Boston Dynamics",
      time: "2020 - 2023",
      desc: "Engineered lightweight titanium articulation joints for quadruped robotics. Managed structural integrity testing and FEA simulation."
    },
    {
      id: 3,
      role: "B.S. Mechanical Engineering",
      company: "Massachusetts Institute of Technology",
      time: "2016 - 2020",
      desc: "Specialized in advanced kinematics and thermodynamics. Capstone project: Autonomous drone chassis using generative design."
    }
  ];

  return (
    <section className="timeline-section" id="experience">
      <div className="timeline-header">
        <h2 className="headline" style={{ fontSize: '3rem' }}>Experience.</h2>
        <p className="subtitle" style={{ fontSize: '1.2rem' }}>A history of innovation.</p>
      </div>

      <div className="timeline-container">
        <div className="timeline-line"></div>
        {experiences.map((exp, idx) => (
          <div key={exp.id} className={`timeline-item ${idx % 2 === 0 ? 'left' : 'right'}`}>
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <span className="timeline-time">{exp.time}</span>
              <h3 className="timeline-role">{exp.role}</h3>
              <h4 className="timeline-company">{exp.company}</h4>
              <p className="timeline-desc">{exp.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
