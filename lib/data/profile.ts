export const hero = {
  name: "Carlos Soriano",
  title: "Full Stack Engineer & DevOps Catalyst",
  summary:
    "Blending resilient architecture, sleek frontends, and automated pipelines to launch experiences users love and teams trust.",
  location: "Manila, Philippines",
  email: "csoriano917@gmail.com",
  phone: "+63 919 736 8885",
  availability: "Open to frontend, full stack, and platform engineering roles"
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" }
];

export const experiences = [
  {
    company: "Metrobank",
    role: "Full Stack Engineer & DevOps",
    period: "Nov 2023 – Present",
    achievements: [
      "Built reusable React/Redux experiences for the Order Management System powering wealth managers with real-time data.",
      "Designed LoopBack.js REST APIs secured with Keycloak SSO and JWT to unify microservices access.",
      "Automated GitLab CI/CD pipelines and environment provisioning, slashing deployment time and regression risk.",
      "Partnered with cross-functional teams to debug infrastructure bottlenecks with Linux tooling and observability."
    ]
  },
  {
    company: "San Mateo Municipal LGU",
    role: "Frontend Developer",
    period: "Feb 2023 – Nov 2023",
    achievements: [
      "Delivered a modern civic engagement site with React, HTML5, and CSS best practices.",
      "Embedded accessibility and performance optimizations for inclusive, fast user experiences across browsers."
    ]
  }
];

export const projects = [
  {
    name: "AI-Resume Analyzer",
    description:
      "Tailored resume feedback and ATS scoring using React, Claude Code, and Kimi K2 with secure file workflows.",
    results: [
      "Guides applicants with actionable insights tied to target job descriptions.",
      "Reusable component system for rapid feature delivery."
    ],
    links: [
      { label: "Case Study", href: "#" }
    ],
    stack: ["React", "React Router", "Claude Code", "Kimi K2"]
  },
  {
    name: "FloodWatch",
    description:
      "Community flood monitoring portal that surfaces real-time advisories from PAGASA and coordinates LGU responses.",
    results: [
      "Highlights critical alerts instantly with contextual evacuation guidance.",
      "Includes LGU admin console for evacuation center management."
    ],
    links: [
      { label: "Product Tour", href: "#" }
    ],
    stack: ["TypeScript", "React", "Realtime APIs"]
  },
  {
    name: "Flightly",
    description:
      "Flight management dashboard orchestrating bookings, crew assignments, and route insights.",
    results: [
      "Full CRUD workflows built with PHP and MySQL backend services.",
      "Responsive UI that scales from ops tablets to control center displays."
    ],
    stack: ["JavaScript", "PHP", "MySQL"]
  },
  {
    name: "Philippine Library",
    description:
      "E-commerce concept that curates Filipino literature with API-powered discovery experiences.",
    results: [
      "Composable front-end built with semantic HTML, BEM CSS, and dynamic content feeds."
    ],
    stack: ["HTML", "BEM", "JavaScript", "REST APIs"]
  }
];

export const education = {
  institution: "Technological Institute of the Philippines",
  degree: "Bachelor of Science in Computer Science",
  period: "June 2019 – May 2023",
  honors: [
    "Dean's Lister (SY 2021-2022)",
    "Dean's Lister (1st Semester SY 2022-2023)"
  ]
};

export const skills = [
  {
    title: "Frontend Craft",
    items: ["React", "Next.js", "Redux", "Redux Saga", "Material UI", "TailwindCSS", "Shadcn UI"]
  },
  {
    title: "Backend & APIs",
    items: ["Node.js", "LoopBack.js", "REST APIs", "MySQL", "PHP"]
  },
  {
    title: "DevOps & Platforms",
    items: ["Linux", "CI/CD", "GitLab", "Infrastructure Management", "Keycloak", "JWT", "Microservices"]
  },
  {
    title: "Collaboration",
    items: ["Agile", "Scrum", "JIRA", "Code Review", "Postman"]
  }
];

export const testimonials = [
  {
    quote:
      "Carlos blends user empathy with rock-solid delivery. He keeps the release train fast without compromising quality.",
    attribution: "Product owner feedback, Metrobank Wealth Technology"
  },
  {
    quote:
      "His accessibility mindset and polish lifted the entire project, helping us serve every resident better.",
    attribution: "Digital services lead, San Mateo Municipal LGU"
  }
];
