import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="logo-text">yaren canli 🌙</div>

      <nav className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/experience">Experience</NavLink>
        <NavLink to="/projects">Projects</NavLink>
      </nav>

      <a href="mailto:yaren@canli.dev" className="talk-btn">
        Contact Me
      </a>
    </header>
  );
}

export default Navbar;
