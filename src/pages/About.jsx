function About() {
  return (
    <section id="about" className="section-wrapper section-light">
      <div className="section-content">
        <span className="kicker">About Me</span>
        <h1>Get to Know <span className="accent-script">Hariharan</span></h1>
        
        <div className="solid-card" style={{marginTop: '40px'}}>
          <p style={{fontSize: '18px', color: 'var(--text-gray)'}}>
            I am a Computer Science student passionate about frontend development.
            I enjoy learning React, improving UI designs, and building real-world
            projects step by step to craft exceptional digital experiences.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;