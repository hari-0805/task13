function Home() {
  function handleClick() {
    alert("Thanks for visiting my portfolio 😊");
  }
  return (
    <section id="home" className="section-wrapper section-light">
      <div className="section-content hero">
        <h1>
          Hello, I'm <span className="accent-script">Hariharan</span> 👋
        </h1>
        <p>
          Frontend Developer focused on building clean, responsive, and
          beautiful React applications that provide great user experiences.
        </p>
        <button className="btn-primary" onClick={handleClick}>Say Hi</button>
      </div>
    </section>
  );
}
export default Home;