function Projects() {
  return (
    <section id="projects" className="section-wrapper section-dark">
      <div className="section-content">
        <span className="kicker">Featured Work</span>
        <h1>My <span className="accent-script">Projects Model</span></h1>
        <div className="grid-3">
          <div className="solid-card">
            <h3 style={{ marginBottom: '10px' }}>Portfolio Website</h3>
            <p style={{ color: 'var(--text-gray)' }}>A modern, responsive portfolio built with React, Vite, CSS.</p>
          </div>
          <div className="solid-card highlight-card">
            <h3 style={{ marginBottom: '10px' }}>React Mini Projects</h3>
            <p style={{ color: '#000' }}>A collection of small practical applications.</p>
          </div>
          <div className="solid-card">
            <h3 style={{ marginBottom: '10px' }}>CRUD Applications</h3>
            <p style={{ color: 'var(--text-gray)' }}>Full-stack capable applications demonstrating data handling.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Projects;