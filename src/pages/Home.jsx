import bgImage from "../assets/background.jpg";
import githubLogo from "../assets/github_logo.png";
import linkedlinLogo from "../assets/linkedlin_logo.png";
import profileImg from "../assets/Yaren.png";

function Home() {
  return (
    <section
      id="home"
      className="home"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="overlay"></div>

      <div className="page-content">
        <header className="navbar">
          <div className="logo-text">yaren canli 🌙</div>

          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#aboutMe">About Me</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
          </nav>

          <a href="mailto:yaren@canli.dev" className="talk-btn">
            Contact Me
          </a>
        </header>

        <div className="hero">
          <div className="hero-left">
            <p className="intro">I am Yaren Canlı</p>

            <h1>
              Computer Engineering
              <br />
              Student
            </h1>

            <p className="description">
              Interested in software development, web technologies, and building
              clean, practical, and modern applications.
            </p>

            <div className="social-icons">
              <a
                href="https://github.com/Yarencnl"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={githubLogo} alt="GitHub" />
              </a>

              <a
                href="https://www.linkedin.com/in/yaren-c-a55539242/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={linkedlinLogo} alt="LinkedIn" />
              </a>
            </div>
          </div>

          <div className="hero-right">
              <img src={profileImg} alt="Yaren" />
          </div>
        </div>

        <section id="aboutMe" className="about">
          <h2>About Me</h2>

          <div className="cards">
            <div className="card">
              <div className="card-inner">
                <div className="card-front">
                  <img src="/images/code.jpg" alt="Karabuk University" />
                  <h3>Karabuk University</h3>
                </div>
                <div className="card-back">
                  <p>I enjoy building modern software applications.</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-inner">
                <div className="card-front">
                  <img src="/images/web.jpg" alt="Siber Vatan" />
                  <h3>Siber Vatan</h3>
                </div>
                <div className="card-back">
                  <p>Interested in frontend & backend technologies.</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-inner">
                <div className="card-front">
                  <img src="/images/design.jpg" alt="42 Istanbul" />
                  <h3>42 Istanbul</h3>
                </div>
                <div className="card-back">
                  <p>I care about clean and modern UI design.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <h2>Experience</h2>
          <p>Buraya becerilerini yazacaksın</p>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <p>Buraya projelerini yazacaksın</p>
        </section>
      </div>
    </section>
  );
}

export default Home;