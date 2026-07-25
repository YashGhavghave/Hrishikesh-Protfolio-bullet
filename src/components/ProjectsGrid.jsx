import './ProjectsGrid.css';

export default function ProjectsGrid() {
  const projects = [
    {
      id: 1,
      year: "2025",
      title: "V6 Engine Block Redesign",
      desc: "Optimized coolant flow pathways and reduced overall block weight by 12% using generative design and advanced finite element analysis (FEA).",
      tags: ["SolidWorks", "FEA", "Thermodynamics", "Generative Design"]
    },
    {
      id: 2,
      year: "2024",
      title: "Aerospace Turbine Housing",
      desc: "Engineered a high-heat tolerance titanium housing for experimental micro-turbines. Conducted extreme thermal stress testing to ensure zero-point failure.",
      tags: ["AutoCAD", "Materials Science", "Thermal Testing"]
    },
    {
      id: 3,
      year: "2023",
      title: "Automated Assembly Robotics",
      desc: "Designed the physical end-effector arms for a high-speed automotive assembly line, achieving a 0.01mm tolerance constraint over 100,000 cycles.",
      tags: ["Robotics", "Kinematics", "Precision Manufacturing"]
    }
  ];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section className="projects-section" id="projects-grid">
      <div className="projects-header">
        <h2 className="headline" style={{ fontSize: '3rem' }}>Selected Works.</h2>
        <p className="subtitle" style={{ fontSize: '1.2rem' }}>A showcase of precision engineering.</p>
      </div>
      
      <div className="projects-grid">
        {projects.map(project => (
          <div 
            key={project.id} 
            className="project-card"
            onMouseMove={handleMouseMove}
          >
            <div className="card-content">
              <span className="project-year">{project.year}</span>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
