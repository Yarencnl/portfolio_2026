const volunteering = [
  {
    date: "Dec 2025 - Present",
    active: true,
    role: "Core Team Member",
    org: "GDG on Campus Karabük University",
  },
  {
    date: "Sep 2023 - Jan 2025",
    role: "Club Vice President",
    org: "LÖSEV Club, Karabük University",
  },
];

function Volunteering() {
  return (
    <section className="featured" id="volunteering">
      <h2>Volunteering</h2>

      <div className="vol-list">
        {volunteering.map((item) => (
          <div className="vol-item" key={item.role}>
            <p className={item.active ? "vol-date active" : "vol-date"}>
              <span className="vol-dot"></span>
              {item.date}
            </p>
            <h3>{item.role}</h3>
            <p className="vol-org">{item.org}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Volunteering;
