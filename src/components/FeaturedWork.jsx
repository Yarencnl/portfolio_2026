import { Link } from "react-router-dom";

const featured = [
  {
    perms: "drwxr-xr-x",
    kind: "lab",
    name: "broken-authentication-lab/",
    text: "logic flaws in a password reset flow",
    slug: "broken-auth-lab",
  },
  {
    perms: "drwxr-xr-x",
    kind: "lab",
    name: "csrf-lab/",
    text: "account deletion with no CSRF token",
    slug: "csrf-lab",
  },
  {
    perms: "drwxr-xr-x",
    kind: "ios",
    name: "SecureSecretManager-iOS/",
    text: "password vault on Keychain and biometrics",
    slug: "secure-secret-manager",
  },
  {
    perms: "-rw-r--r--",
    kind: "blog",
    name: "altaysec-arsiv.md",
    text: "my security research and write-ups",
    href: "https://arsiv.altaysec.com.tr/yazar/yaren-canli/",
  },
  {
    perms: "drwxr-xr-x",
    kind: "app",
    name: "eflatun-optik/",
    text: "store management app for an optical shop",
    slug: "eflatun-optik",
  },
];

function FeaturedWork() {
  return (
    <section className="featured" id="work">
      <h2>Featured Work</h2>

      <div className="terminal">
        <div className="terminal-bar">
          <span className="terminal-dot red"></span>
          <span className="terminal-dot yellow"></span>
          <span className="terminal-dot green"></span>
          <span className="terminal-title">yaren@canli: ~/work</span>
        </div>

        <div className="terminal-body">
          <p className="terminal-line">
            <span className="prompt-user">yaren@canli</span>:
            <span className="prompt-path">~/work</span>${" "}
            <span className="terminal-command">ls -la</span>
          </p>

          <div className="ls-list">
            {featured.map((item) => {
              const columns = (
                <>
                  <span className="ls-perms">{item.perms}</span>
                  <span className="ls-kind">{item.kind}</span>
                  <span className="ls-name">{item.name}</span>
                  <span className="ls-text"># {item.text}</span>
                </>
              );

              if (item.slug) {
                return (
                  <Link
                    className="ls-row"
                    key={item.name}
                    to={`/projects?p=${item.slug}`}
                  >
                    {columns}
                  </Link>
                );
              }

              return (
                <a
                  className="ls-row"
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {columns}
                </a>
              );
            })}
          </div>

          <p className="terminal-line">
            <span className="prompt-user">yaren@canli</span>:
            <span className="prompt-path">~/work</span>${" "}
            <a
              className="ls-open"
              href="https://labs.altaysec.com.tr"
              target="_blank"
              rel="noopener noreferrer"
            >
              open https://labs.altaysec.com.tr
            </a>
            <span className="terminal-cursor"></span>
          </p>
        </div>
      </div>
    </section>
  );
}

export default FeaturedWork;
