const mainCerts = [
  {
    name: "Certified Cybersecurity Foundations (CORE)",
    issuer: "Hackviser",
    date: "Jul 2026",
    id: "HV-CORE-ETBRUEO5",
  },
  {
    name: "Türkiye Siber Vatan Programı 2026",
    issuer: "Siber Vatan",
    date: "Jun 2026",
    id: "52067774268757",
  },
];

const otherCerts = [
  { name: "Supervised Learning with scikit-learn", issuer: "DataCamp" },
  { name: "GitHub Foundations", issuer: "DataCamp" },
  { name: "Introduction to Shell", issuer: "DataCamp" },
];

function Certifications() {
  return (
    <section className="featured" id="certifications">
      <h2>Certifications</h2>

      <div className="cert-grid">
        {mainCerts.map((cert) => (
          <div className="cert-card" key={cert.name}>
            <div className="cert-top">
              <span className="cert-issuer">{cert.issuer}</span>
              <span className="cert-date">{cert.date}</span>
            </div>
            <h3>{cert.name}</h3>
            <p className="cert-id">ID: {cert.id}</p>
          </div>
        ))}
      </div>

      <div className="cert-chips">
        {otherCerts.map((cert) => (
          <span className="cert-chip" key={cert.name}>
            {cert.name} <em>{cert.issuer}</em>
          </span>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
