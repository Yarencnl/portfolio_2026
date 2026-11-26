export const projects = [
  {
    slug: "broken-auth-lab",
    kind: "pentest lab",
    color: "#ff2a85",
    title: "Broken Authentication Lab",
    shortDesc:
      "An interactive lab for exploiting logic flaws in a password reset flow.",
    longDesc:
      "An interactive penetration testing lab built for AltaySec to explore logic flaws in web applications and weaknesses in password reset mechanisms. Solve it online on AltaySec Labs or run it locally with Docker.",
    features: [
      {
        label: "Vulnerability",
        text: "Missing authorization check in the password reset flow (Broken Authentication / Logic Flaw).",
      },
      {
        label: "Frontend",
        text: "React + Vite with a Matrix-themed interface.",
      },
      { label: "Backend", text: "Node.js & Express." },
      {
        label: "Setup",
        text: "Runs with a single command through Docker Compose.",
      },
    ],
    steps: [
      "Clone or download the project.",
      "Open a terminal in the project root.",
      "Run the command below.",
    ],
    command: "docker compose up --build",
    notes: [
      "Burp Suite or Google Chrome is recommended.",
      "Look at what the server sends over the wire, not at what the interface tells you.",
      "The flag appears on screen once you manage to log in.",
      "You can verify the flag on AltaySec Labs.",
    ],
    techs: ["React", "Vite", "Node.js", "Express", "Docker"],
    github: "https://github.com/Yarencnl/altaysec-pass-reset-lab",
    extra: {
      label: "Solve on AltaySec Labs",
      href: "https://labs.altaysec.com.tr",
    },
  },
  {
    slug: "csrf-lab",
    kind: "pentest lab",
    color: "#ff2a85",
    title: "CSRF Lab",
    shortDesc:
      "A lab for exploiting a state-changing request that has no CSRF protection.",
    longDesc:
      'An interactive penetration testing lab built for AltaySec to explore CSRF (Cross-Site Request Forgery) and logic flaws in session management. The goal: get the victim\'s account deleted without the victim ever pressing the "Delete my account" button.',
    features: [
      {
        label: "Vulnerability",
        text: "A state-changing request with no CSRF token validation.",
      },
      {
        label: "Frontend",
        text: "React + Vite with a notebook-themed interface.",
      },
      {
        label: "Backend",
        text: "Node.js & Express with cookie-based session management.",
      },
      {
        label: "Setup",
        text: "Runs with a single command through Docker Compose.",
      },
    ],
    steps: [
      "Clone or download the project.",
      "Open a terminal in the project root.",
      "Run the command below.",
    ],
    command: "docker compose up --build",
    notes: [
      "The victim app runs at http://localhost:5173 and the backend API at http://localhost:4000.",
      "Serve your exploit page from http://localhost:<port>. 127.0.0.1 and file:// count as cross-site, so the session cookie is not sent.",
      "Deleting the account from the app's own interface returns no flag. The flag only comes back when the request is triggered from outside.",
    ],
    techs: ["React", "Vite", "Node.js", "Express", "Docker"],
    github: "https://github.com/Yarencnl/altaysec-csrf-lab-easy",
  },
  {
    slug: "secure-secret-manager",
    kind: "ios security",
    color: "#00e5ff",
    title: "Secure Secret Manager",
    shortDesc:
      "A security-focused iOS vault built on Keychain, biometrics and jailbreak detection.",
    longDesc:
      "A security-focused iOS vault for passwords and secrets, built to practice Apple's secure storage standards hands-on: Keychain, biometrics and jailbreak detection. It follows a defense-in-depth approach, where no single layer claims to give full protection on its own.",
    features: [
      {
        label: "Authentication",
        text: "Mandatory Face ID / Touch ID on launch and before any sensitive data is shown.",
      },
      {
        label: "Encrypted storage",
        text: "Passwords live in the iOS Keychain, the device's hardware-backed encryption layer, instead of UserDefaults.",
      },
      {
        label: "Jailbreak detection",
        text: "Device integrity is checked with 5 techniques (file paths, sandbox violation, URL schemes, fork(), dynamic library scan). The app locks completely on an unsafe device.",
      },
      {
        label: "Screen protection",
        text: "A blur overlay when the app goes to the background, plus screenshot detection, to prevent data leaks.",
      },
      {
        label: "Architecture",
        text: "MVVM (Model-View-ViewModel) for clean, testable code.",
      },
    ],
    steps: [
      "Install Xcode 15+ with the iOS 17+ SDK.",
      "Clone or download the project.",
      "Open SecureSecretManager.xcodeproj in Xcode.",
      "Press ⌘R to run it in the simulator.",
    ],
    notes: [
      "Passwords themselves are never written to Core Data. Only the key that points to the Keychain entry is stored.",
      "Jailbreak detection can be bypassed. This is a known limitation and a deliberate design decision (see OWASP MASTG, Jailbreak Detection).",
    ],
    techs: ["Swift", "iOS", "Keychain", "Face ID / Touch ID", "MVVM", "Xcode"],
    github: "https://github.com/Yarencnl/SecureSecretManager-IOS",
  },
  {
    slug: "kriptoy",
    kind: "crypto tool",
    color: "#f1c40f",
    title: "KriptoY",
    shortDesc:
      "A Matrix-inspired web tool for encoding and decoding data in real time.",
    longDesc:
      "A Matrix-inspired web tool for encoding and decoding data, designed with a cyberpunk look for security enthusiasts and developers.",
    features: [
      {
        label: "Matrix rain UI",
        text: "A dynamic, terminal-style background.",
      },
      {
        label: "Real-time conversion",
        text: "Results update instantly as you type.",
      },
      { label: "Multiple formats", text: "ASCII, Base64, Base32 and Binary." },
      { label: "Responsive", text: "Works on every screen size." },
    ],
    techs: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Yarencnl/KriptoY",
    extra: {
      label: "Open live demo",
      href: "https://Yarencnl.github.io/KriptoY/",
    },
  },
  {
    slug: "course-platform",
    kind: "web app",
    color: "#f1c40f",
    title: "Course Platform",
    shortDesc:
      "An online course registration and education management platform.",
    longDesc:
      "A web-based platform where instructors create course content and students enroll in courses. Built with PHP, MySQL, JavaScript and AJAX.",
    features: [
      {
        label: "Secure login",
        text: "Registration and login with bcrypt password hashing.",
      },
      {
        label: "Role-based access",
        text: "Separate Student, Instructor and Admin roles.",
      },
      { label: "Filtering", text: "Browse courses by category and level." },
      {
        label: "AJAX",
        text: "Live course search, enrollment and progress updates without reloading the page.",
      },
      { label: "CRUD", text: "Add, edit and delete courses." },
      { label: "Dashboard", text: "Enrollment statistics at a glance." },
    ],
    techs: ["PHP", "MySQL", "JavaScript", "AJAX", "HTML", "CSS"],
    github: "https://github.com/Yarencnl/Kurs-Platformu",
  },
  {
    slug: "eflatun-optik",
    kind: "desktop app",
    color: "#00e5ff",
    title: "Eflatun Optik",
    shortDesc: "A Windows Forms application for managing an optical store.",
    longDesc:
      "A Windows Forms application built for the Visual Programming course. It lets an optical store track its stock, user logins and sales analysis digitally.",
    features: [
      {
        label: "Two logins",
        text: 'Separate admin and customer interfaces with a "remember me" option.',
      },
      {
        label: "Stock and sales",
        text: "Stock management, user operations and sales analysis.",
      },
      {
        label: "Visualization",
        text: "Stock status shown with pie charts (Chart control).",
      },
      { label: "Database", text: "Backed by SQLite." },
    ],
    techs: [
      "C#",
      ".NET Framework",
      "SQLite",
      "Windows Forms",
      "Visual Studio 2022",
    ],
    github: "https://github.com/Yarencnl/EflatunOptik_VPProject",
  },
];
