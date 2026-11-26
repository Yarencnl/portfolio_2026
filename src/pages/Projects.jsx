import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { projects } from "../data/projects";
import "./Projects.css";

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function ProjectCard({ project, onSelect }) {
  return (
    <button
      type="button"
      className="pj-card"
      style={{ "--accent": project.color }}
      onClick={() => onSelect(project)}
    >
      <span className="pj-card-top">
        <span className="pj-kind">{project.kind}</span>
        <span className="pj-path">~/projects/{project.slug}</span>
      </span>
      <span className="pj-card-title">{project.title}</span>
      <span className="pj-card-desc">{project.shortDesc}</span>
      <span className="pj-tags">
        {project.techs.slice(0, 4).map((t) => (
          <span key={t}>{t}</span>
        ))}
        {project.techs.length > 4 && <span>+{project.techs.length - 4}</span>}
      </span>
      <span className="pj-card-open">$ cat README.md</span>
    </button>
  );
}

function ProjectDetail({ project, onBack }) {
  return (
    <div className="pj-detail" style={{ "--accent": project.color }}>
      <button type="button" className="pj-back" onClick={onBack}>
        $ cd ..
      </button>

      <article className="pj-doc">
        <header className="pj-doc-bar">
          <span>~/projects/{project.slug}/README.md</span>
          <span className="pj-kind">{project.kind}</span>
        </header>

        <div className="pj-doc-body">
          <h1>{project.title}</h1>
          <p className="pj-lead">{project.longDesc}</p>

          <h2 className="pj-heading">features</h2>
          <ul className="pj-list">
            {project.features.map((f) => (
              <li key={f.label}>
                <strong>{f.label}:</strong> {f.text}
              </li>
            ))}
          </ul>

          {project.steps && (
            <>
              <h2 className="pj-heading">setup</h2>
              <ol className="pj-list pj-steps">
                {project.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              {project.command && (
                <pre className="pj-code">
                  <span>$</span> {project.command}
                </pre>
              )}
            </>
          )}

          {project.notes && (
            <>
              <h2 className="pj-heading">notes</h2>
              <ul className="pj-list pj-notes">
                {project.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </>
          )}

          <h2 className="pj-heading">stack</h2>
          <div className="pj-tags">
            {project.techs.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>

          <div className="pj-actions">
            <a
              className="pj-btn pj-btn-main"
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon />
              View on GitHub
            </a>
            {project.extra && (
              <a
                className="pj-btn"
                href={project.extra.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.extra.label} ↗
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const slug = params.get("p");
  const selected = projects.find((p) => p.slug === slug) || null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <section id="projects" className="pj-section">
      {selected ? (
        <ProjectDetail project={selected} onBack={() => setParams({})} />
      ) : (
        <>
          <h2 className="pj-title">Projects</h2>
          <p className="pj-sub">$ ls ~/projects</p>
          <div className="pj-grid">
            {projects.map((p) => (
              <ProjectCard
                key={p.slug}
                project={p}
                onSelect={(proj) => setParams({ p: proj.slug })}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
