import githubLogo from "../assets/github_logo.png";
import linkedinLogo from "../assets/linkedin_logo.png";
import mediumLogo from "../assets/medium.png";
import profileImg from "../assets/Yaren.jpg";
import TypedRoles from "../components/TypedRoles";
import AboutStatement from "../components/AboutStatement";
import FeaturedWork from "../components/FeaturedWork";
import Certifications from "../components/Certifications";
import Volunteering from "../components/Volunteering";
import "./Home.css";

function Home() {
  return (
    <>
      <div className="hero">
        <div className="hero-left">
          <p className="prompt-line">
            <span className="prompt-user">yaren@canli</span>:
            <span className="prompt-path">~</span>$ whoami
          </p>

          <h1>
            Computer Engineering
            <br />
            Student
          </h1>

          <TypedRoles />

          <p className="description">
            Breaking things on purpose, then teaching others how. I build
            pentest labs, write about security, and tinker with Swift.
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
              <img src={linkedinLogo} alt="LinkedIn" />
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

      <section className="about" id="about">
        <h2>About Me</h2>
        <AboutStatement />
      </section>

      <FeaturedWork />

      <Certifications />

      <Volunteering />
    </>
  );
}

export default Home;
