export const experiences = [
  {
    company: "AltaySec",
    meta: "Remote",
    roles: [
      {
        title: "R&D Security Developer",
        date: "Oct 2026 - Present",
        active: true,
      },
      {
        title: "Cyber Security Lab Developer",
        date: "Jul 2026 - Present",
        active: true,
        text: "Developing interactive penetration testing labs for AltaySec Labs, helping cybersecurity learners practically experience real-world vulnerabilities. I design scenario-based lab environments covering various web security vulnerabilities, making them deployable via Docker containers.",
        bullets: [
          "Designing and developing practical pentest labs based on realistic scenarios",
          "Containerizing lab environments using Docker to ensure consistent, reproducible setups",
          "Writing scenario descriptions, hints, and flag-validation logic to guide users toward the correct methodology (e.g. traffic analysis with Burp Suite)",
        ],
        links: [
          {
            label: "labs.altaysec.com.tr",
            href: "https://labs.altaysec.com.tr",
          },
        ],
      },
      {
        title: "Researcher & Writer",
        date: "Jul 2026 - Present",
        active: true,
        links: [
          {
            label: "AltaySec Arşiv: Yazılarım",
            href: "https://arsiv.altaysec.com.tr/yazar/yaren-canli/",
          },
          {
            label: "github: awesome-ai-security-tr",
            href: "https://github.com/Yarencnl/awesome-ai-security-tr",
          },
        ],
      },
    ],
  },
  {
    company: "Tugay Siber Savunma Sistemleri A.Ş.",
    meta: "İstanbul, Türkiye · Remote",
    roles: [
      {
        title: "Cyber Security Engineering Intern",
        date: "Aug 2026 - Sep 2026",
        tags: ["Cybersecurity", "Network Security"],
      },
    ],
  },
  {
    company: "Kodpit Teknoloji A.Ş.",
    meta: "Denizli, Türkiye · Hybrid",
    roles: [
      {
        title: "Cyber Security Engineering Intern",
        date: "Jul 2026 - Aug 2026",
        text: "During my hybrid internship at Kodpit Teknoloji A.Ş., I defined and developed the SecureSecretManager-iOS project from the ground up. Focusing on the secure storage of passwords and sensitive data within the iOS ecosystem, I practically implemented secure data protection standards.",
        tags: ["iOS Security", "Keychain", "Biometrics", "Jailbreak Detection"],
        links: [
          {
            label: "github: SecureSecretManager-iOS",
            href: "https://github.com/Yarencnl/SecureSecretManager-IOS",
          },
        ],
      },
    ],
  },
  {
    company: "Siber Vatan",
    meta: "Karabük, Türkiye · Hybrid",
    roles: [
      {
        title: "Penetration Testing & Cybersecurity Training Program",
        date: "Dec 2025 - Jul 2026",
        text: "As part of the Siber Vatan Program, I completed a hands-on training process focused on cybersecurity. During the program, I worked on:",
        bullets: [
          "Linux (Kali) environment setup and basic security configurations",
          "Reconnaissance and attack surface analysis using tools such as Nmap",
          "Vulnerability detection and analysis using tools like Nuclei",
          "Web application security fundamentals including XSS, SQL Injection, and File Inclusion",
          "Controlled testing scenarios in an isolated lab environment using the Metasploit Framework",
          "Competed in 2 Capture The Flag (CTF) events",
        ],
        tags: [
          "Kali Linux",
          "Metasploit Framework",
          "Nmap",
          "Nuclei",
          "Burp Suite",
          "Web Application Security",
          "CTF",
        ],
      },
    ],
  },
  {
    company: "Demir Çelik Enstitüsü",
    meta: "Karabük, Türkiye · Hybrid",
    roles: [
      {
        title: "Backend Developer Intern",
        date: "Nov 2024 - May 2025",
        text: "Volunteer internship. I had the opportunity to learn and become familiar with backend development concepts using Go (Golang) and the Fiber framework.",
        bullets: [
          "Building basic HTTP endpoints using Go and Fiber",
          "Understanding backend application structure and the MVC pattern",
          "Working with MySQL for simple database operations",
          "Setting up local development environments using XAMPP",
        ],
        tags: ["Golang", "Fiber Framework"],
      },
    ],
  },
  {
    company: "42 Türkiye",
    meta: "İstanbul, Türkiye · On-site",
    roles: [
      {
        title: "42 Istanbul Piscine Education",
        date: "Jul 2024",
        text: "Successfully completed the 42 Istanbul Piscine, an intensive 1-month coding bootcamp focused on problem solving, algorithms, and low-level programming.",
        bullets: [
          "C programming and memory management",
          "Algorithmic thinking and problem solving",
          "Shell scripting and Linux environment",
          "Peer-to-peer learning and code reviews",
        ],
        tags: ["C", "Git", "Algorithms", "Shell Scripting"],
      },
    ],
  },
];
