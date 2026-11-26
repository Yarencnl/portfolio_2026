import { experiences } from "../data/experience";
import "./Experience.css";

function Experience() {
  return (
    <section className="section experience">
      <h2>Experience</h2>
      <p className="exp-command">$ cat experience.log</p>

      <div className="timeline">
        {experiences.map((exp) => (
          <div className="timeline-item" key={exp.company}>
            <span className="timeline-dot"></span>

            <div className="exp-card">
              <div className="exp-card-header">
                <h3>{exp.company}</h3>
                <span className="exp-meta">{exp.meta}</span>
              </div>

              {exp.roles.map((role) => (
                <div className="exp-role" key={role.title}>
                  <div className="exp-role-top">
                    <h4>{role.title}</h4>
                    <span
                      className={role.active ? "exp-date active" : "exp-date"}
                    >
                      {role.date}
                    </span>
                  </div>

                  {role.text && <p className="exp-text">{role.text}</p>}

                  {role.bullets && (
                    <ul className="exp-list">
                      {role.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {role.tags && (
                    <div className="exp-tags">
                      {role.tags.map((t) => (
                        <span className="exp-tag" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {role.links && (
                    <div className="exp-links">
                      {role.links.map((link) => (
                        <a
                          className="exp-link"
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
