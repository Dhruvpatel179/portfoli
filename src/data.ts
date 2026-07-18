import { PortfolioData } from "./types";

export const kothiyaDhruvData: PortfolioData = {
  name: "Kothiya Dhruv",
  titleRoles: [
    "Computer Science Student",
    "Club President — Dev Infinity Club",
    "Web Team Member — Code Vimarsh Club",
    "Full-Stack Web Developer"
  ],
  tagline: "BE-2 (2nd Year) Computer Science Engineering student at MSU Baroda. Passionate about building premium, responsive web applications and leading collaborative tech communities.",
  aboutText: "I am a second-year Computer Science Engineering student at The Maharaja Sayajirao University of Baroda (MSU Baroda) with a deep passion for full-stack web development and UI/UX. Currently, I serve as the Club President of Dev Infinity Club, where I drive workshops and coordinate team learning, and work as a Web Team Member at Code Vimarsh Club, building digital platforms.",
  education: "The Maharaja Sayajirao University of Baroda (MSU Baroda) — BE-2 Computer Science Engineering",
  aboutStats: [
    { label: "Year of Study", value: "2nd Year CSE" },
    { label: "Leadership Roles", value: "2+ Club Roles" },
    { label: "Projects Completed", value: "10+ Built" }
  ],
  skills: [
    // Languages
    { name: "C", category: "Languages", iconName: "Code", level: 90 },
    { name: "C++", category: "Languages", iconName: "Code2", level: 85 },
    { name: "Java", category: "Languages", iconName: "Coffee", level: 80 },
    { name: "Python", category: "Languages", iconName: "FileCode", level: 75 },
    { name: "JavaScript", category: "Languages", iconName: "Terminal", level: 90 },
    
    // Frontend
    { name: "HTML5", category: "Frontend", iconName: "Html5", level: 95 },
    { name: "CSS3", category: "Frontend", iconName: "Css3", level: 90 },
    { name: "React.js", category: "Frontend", iconName: "Atom", level: 88 },
    { name: "Tailwind CSS", category: "Frontend", iconName: "Wind", level: 92 },
    
    // Backend
    { name: "Node.js", category: "Backend", iconName: "Server", level: 82 },
    { name: "Express.js", category: "Backend", iconName: "Layers", level: 85 },
    
    // Databases
    { name: "MySQL", category: "Databases", iconName: "Database", level: 80 },
    { name: "MongoDB", category: "Databases", iconName: "DatabaseBackup", level: 78 },
    
    // Tools
    { name: "Git", category: "Tools", iconName: "GitBranch", level: 88 },
    { name: "GitHub", category: "Tools", iconName: "Github", level: 90 },
    { name: "VS Code", category: "Tools", iconName: "Laptop", level: 95 }
  ],
  experience: [
    {
      id: "exp-1",
      role: "Club President",
      company: "Dev Infinity Club, MSU Baroda",
      duration: "Aug 2025 - Present",
      description: [
        "Leading a community of 200+ technology enthusiasts and engineering students.",
        "Organizing technical workshops, hackathons, and dev meetups to foster hands-on learning.",
        "Mentoring junior members on full-stack development, collaboration, and open-source contributions."
      ]
    },
    {
      id: "exp-2",
      role: "Web Team Member",
      company: "Code Vimarsh Club, MSU Baroda",
      duration: "Oct 2024 - Present",
      description: [
        "Collaborating with standard web teams to build, test, and host official event landing pages.",
        "Ensuring fluid responsive designs across mobile, tablet, and desktop viewports.",
        "Integrated dynamic interactive features, form submissions, and countdown timers for major club competitions."
      ]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "EVM Simulator",
      description: "A complete electronic voting machine web simulator featuring admin PIN gating, dynamic candidate configuration, secure vote logging, and live real-time result visualizer charts.",
      tech: ["HTML5", "CSS3", "JavaScript", "Local Storage", "ChartJS"],
      githubUrl: "https://github.com/kothiyadhruv2008/evm-simulator",
      liveUrl: "#",
      image: "evm_simulator"
    },
    {
      id: "proj-2",
      title: "Premium Glassmorphic Portfolio",
      description: "An interactive, customizer-ready glassmorphic single-page portfolio website designed with warm ivory and gold accents. Features 3D shrinking navbar, custom animated particle canvas, scroll-triggered timeline, and editable configuration panel.",
      tech: ["React.js", "Tailwind CSS", "Framer Motion", "Lucide Icons"],
      githubUrl: "https://github.com/kothiyadhruv2008/warm-ivory-portfolio",
      liveUrl: "#",
      image: "portfolio_site"
    },
    {
      id: "proj-3",
      title: "MSU Event Portal",
      description: "A centralized, responsive dashboard designed for managing and publicizing tech club events at MSU Baroda. Includes integrated event calendars, registration tracking, and direct developer contact routes.",
      tech: ["React.js", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
      githubUrl: "https://github.com/kothiyadhruv2008/msu-event-portal",
      liveUrl: "#",
      image: "event_portal"
    }
  ],
  achievements: [
    {
      id: "ach-1",
      title: "1st Place - Internal MSU Baroda Hackathon",
      description: "Successfully built and presented an automated student attendance system utilizing RFID and cloud logs within a highly intense 24-hour sprint.",
      date: "Jan 2026",
      iconType: "trophy"
    },
    {
      id: "ach-2",
      title: "Top 5% Rank in Competitive Programming Challenge",
      description: "Consistently resolved algorithmic data structure and graph-related problems in national-level inter-college coding events.",
      date: "Nov 2025",
      iconType: "award"
    },
    {
      id: "ach-3",
      title: "Outstanding Leader Award — Dev Infinity",
      description: "Recognized by student activities council and faculty advisors for exceptional leadership, event execution, and tech education scaling.",
      date: "Dec 2025",
      iconType: "star"
    }
  ],
  email: "kothiyadhruv2008@gmail.com",
  github: "https://github.com/kothiyadhruv2008",
  linkedin: "https://linkedin.com/in/kothiyadhruv",
  resumeUrl: "#"
};

export const kirtanSutariyaData: PortfolioData = {
  ...kothiyaDhruvData,
  name: "Kirtan Sutariya",
  tagline: "BE-2 (2nd Year) Computer Science Engineering student at MSU Baroda. Passionate about frontend aesthetics, responsive fluid designs, and leading tech-club projects.",
  aboutText: "I am a second-year Computer Science Engineering student at MSU Baroda, dedicated to engineering delightful user experiences and polished modern interfaces. As the Club President of Dev Infinity Club, I lead tech activities, and contribute to Code Vimarsh Club's web systems.",
  github: "https://github.com/kirtansutariya",
  linkedin: "https://linkedin.com/in/kirtansutariya",
  email: "kirtansutariya@example.com"
};
