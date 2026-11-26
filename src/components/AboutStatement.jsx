import { useEffect, useRef, useState } from "react";

const aboutParts = [
  {
    text: "I'm a 4th-year Computer Engineering student at Karabuk University and an ",
  },
  { text: "R&D Security Developer at AltaySec", hl: true },
  { text: ", where I build " },
  { text: "Docker-based penetration testing labs", hl: true },
  { text: " and write about security.\n\nMy path into the field ran through " },
  { text: "Siber Vatan, HackViser and CTF competitions", hl: true },
  {
    text: ". Outside security, I build web applications and I'm exploring iOS with ",
  },
  { text: "Swift and SwiftUI", hl: true },
  { text: "." },
];

const aboutStarts = aboutParts.map((_, i) =>
  aboutParts.slice(0, i).reduce((sum, part) => sum + part.text.length, 0),
);

const aboutFacts = [
  { label: "role", value: "R&D Security Developer" },
  { label: "focus", value: "Web, AI and iOS security" },
  { label: "status", value: "4th year, Karabuk University" },
];

function AboutStatement() {
  const total = aboutParts.reduce((sum, part) => sum + part.text.length, 0);
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(0);
  const boxRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setStarted(true);
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setCount(total);
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(boxRef.current);
    return () => observer.disconnect();
  }, [total]);

  useEffect(() => {
    if (!started || count >= total) return;
    const timer = setTimeout(() => setCount(Math.min(total, count + 2)), 18);
    return () => clearTimeout(timer);
  }, [started, count, total]);

  const finished = count >= total;
  const fullText = aboutParts.map((part) => part.text).join("");

  const pieces = aboutParts.map((part, i) => {
    const start = aboutStarts[i];
    const shown = Math.max(0, Math.min(part.text.length, count - start));
    return { ...part, shown };
  });
  const cursorAt = pieces.findIndex((piece) => piece.shown < piece.text.length);

  return (
    <div className="about-box" ref={boxRef}>
      <p className="about-statement" aria-label={fullText}>
        {pieces.map((piece, i) => (
          <span key={i} aria-hidden="true">
            <span className={piece.hl ? "about-hl" : undefined}>
              {piece.text.slice(0, piece.shown)}
            </span>
            {i === cursorAt && started && (
              <span className="about-cursor"></span>
            )}
            <span className="about-hidden">
              {piece.text.slice(piece.shown)}
            </span>
          </span>
        ))}
      </p>

      <dl className={finished ? "about-facts is-visible" : "about-facts"}>
        {aboutFacts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default AboutStatement;
