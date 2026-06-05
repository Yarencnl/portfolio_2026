import { useState, useEffect } from 'react';
import bgImage from "../assets/background.jpg";
import githubLogo from "../assets/github_logo.png";
import linkedlinLogo from "../assets/linkedlin_logo.png";
import mediumLogo from "../assets/medium.png";
import profileImg from "../assets/Yaren.png";
import cyberSecurity from "../assets/cybersecurity.jpg";
import kbüMüh from "../assets/kbuMüh.jpg";
import kırkIki from "../assets/42.jpg";

function Home() {
  const [score, setScore] = useState(0);
  const targetScore = 1167;

  useEffect(() => {
    let start = 0;
    const duration = 7500;
    const counter = setInterval(() => {
      start += Math.ceil(targetScore / (duration / 20));
      if (start >= targetScore) {
        clearInterval(counter);
        setScore(targetScore);
      } else {
        setScore(start);
      }
    }, 20);

    return () => clearInterval(counter);
  }, []);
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
            <a href="#education">Education</a>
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

              <a
                href="https://medium.com/@canliyaren0"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={mediumLogo} alt="Medium" />
              </a>

            </div>
          </div>

          <div className="hero-right">
              <img src={profileImg} alt="Yaren" />
          </div>
        </div>

        <section id="aboutMe" className="about">
          <h2>About Me</h2>
          <p className="description2">
            I'm a Computer Engineering student at Karabük University, focused on full stack development and cybersecurity. I work across the full stack on web projects and I'm currently expanding into Swift and iOS development.
            On the security side, I actively develop myself through Siber Vatan and HackViser, where I've participated in CTF competitions and hands-on penetration testing challenges.
            I enjoy turning complex problems into clean, working software and I'm always building something new.          
          </p>
          <div className="hacker-stats-card">
           <div className="stats-header">
            <span className="platform-name">HACKVISER ...</span>
            <span className="platform-score">{score} Points</span>
           </div>
           <div className="progress-bar-container">
            <div className="progress-bar-fill"></div>
           </div>
          </div>
        </section>

        <section id="education" className="section">
          <h2>Education / Organizations</h2>

          <div className="cards">
            <div className="card">
              <div className="card-inner">
                <div className="card-front">
                  <img src= {kbüMüh} alt="Karabuk University" />
                  <h3>Karabuk University</h3>
                </div>
                <div className="card-back">
                  <p>After admission to the Faculty of Engineering in 2021, I completed a rigorous 2-year English preparatory program. Following this language foundation, I transitioned into my departmental courses and have now successfully advanced to my 4th year in Computer Engineering, where I continue to deepen my academic and theoretical knowledge.</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-inner">
                <div className="card-front">
                  <img src= {cyberSecurity} alt="Siber Vatan" />
                  <h3>Siber Vatan</h3>
                </div>
                <div className="card-back">
                  <p>As an active participant in the Siber Vatan ecosystem, I focus on both offensive and defensive security simulations. I configure Kali Linux environments to perform reconnaissance with Nmap, automate vulnerability scanning using Nuclei, and conduct hands-on analysis to mitigate web-tier vulnerabilities such as SQL Injection, XSS, and File Inclusion. </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-inner">
                <div className="card-front">
                  <img src= {kırkIki} alt="42 Istanbul" />
                  <h3>42 Istanbul</h3>
                </div>
                <div className="card-back">
                  <p>Through the intensive peer-to-peer selection process at 42 Istanbul's Piscine, I immersed myself in the core fundamentals of computer science. Solving complex algorithmic problems using the C programming language allowed me to master low-level memory management and build a disciplined approach to software engineering. </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <h2>Experience</h2>
          <p> </p>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <p> </p>
        </section>
      </div>
    </section>
  );
}

export default Home;