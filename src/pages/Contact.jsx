function Contact() {
  function handleEmailClick() {
    window.location.href = "mailto:hariviji79@gmail.com";
  }
  return (
    <section id="contact" className="section-wrapper section-light">
      <div className="section-content">
        <span className="kicker">Contact Us</span>
        <h1>Let's Talk for <span className="accent-script">Your Next Projects</span></h1>
        <div className="grid-3">
          <div className="solid-card">
            <h3>Get In Touch</h3>
            <p style={{ marginTop: '15px' }}><a href="mailto:hariviji79@gmail.com" style={{ color: 'var(--text-dark)', fontWeight: 'bold' }}>hariviji79@gmail.com</a></p>
            <p style={{ marginTop: '10px' }}><strong>Phone:</strong> 9990277844</p>
            <button className="btn-primary" style={{ marginTop: '30px', width: '100%' }} onClick={handleEmailClick}>Send a Message</button>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Contact;