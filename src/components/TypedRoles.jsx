import { useEffect, useState } from "react";

const roles = [
  "CyberSecurity",
  "AI Security",
  "R&D Security Developer @ AltaySec",
];

function TypedRoles() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const role = roles[roleIndex];
    let delay = deleting ? 35 : 75;
    if (!deleting && length === role.length) delay = 1600;

    const timer = setTimeout(() => {
      if (!deleting && length === role.length) {
        setDeleting(true);
      } else if (deleting && length === 0) {
        setDeleting(false);
        setRoleIndex((roleIndex + 1) % roles.length);
      } else {
        setLength(length + (deleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [roleIndex, length, deleting]);

  return (
    <p className="typed-line">
      <span className="typed-arrow">&gt;</span>{" "}
      {roles[roleIndex].slice(0, length)}
      <span className="typed-cursor"></span>
    </p>
  );
}

export default TypedRoles;
