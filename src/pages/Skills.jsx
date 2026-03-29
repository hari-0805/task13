function Skills() {
  return (
    <section id="skills" className="section-wrapper section-light">
      <div className="section-content">
        <span className="kicker">My Expertise</span>
        <h1>Technical <span className="accent-script">Skills</span></h1>
        <div className="grid-3">
          <div className="solid-card" style={{ padding: '20px', textAlign: 'center', fontWeight: '600' }}>
            HTML5 & CSS3
          </div>
          <div className="solid-card" style={{ padding: '20px', textAlign: 'center', fontWeight: '600' }}>
            JavaScript (ES6+)
          </div>
          <div className="solid-card" style={{ padding: '20px', textAlign: 'center', fontWeight: '600' }}>
            React.js & Vite
          </div>
          <div className="solid-card" style={{ padding: '20px', textAlign: 'center', fontWeight: '600' }}>
            Tailwind CSS
          </div>
          <div className="solid-card" style={{ padding: '20px', textAlign: 'center', fontWeight: '600' }}>
            Git & GitHub
          </div>
          <div className="solid-card" style={{ padding: '20px', textAlign: 'center', fontWeight: '600' }}>
            Responsive Design
          </div>
        </div>
      </div>
    </section>
  );
}
export default Skills;