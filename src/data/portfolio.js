/**
 * portfolio.js — Single source of truth for all portfolio content.
 *
 * HOW TO UPDATE FROM A NEW RESUME:
 * Simply share your updated resume with the AI and ask it to update this file.
 * All sections map 1-to-1 with standard resume sections.
 * No other files need to be changed for content updates.
 *
 * LAST UPDATED: December 2026
 */

// ─── Personal Info ────────────────────────────────────────────────────────────
export const personal = {
  name: "Divyanshu Chander",
  title: "Computer Science Student",
  tagline:
    "CS '26 focused on Linux systems programming, backend engineering, and reliable real-time applications.",
  bio: "Computer Science graduate with strong foundations in operating systems, computer networks, and Linux environments. Experienced in building low-level systems software in C—covering concurrency, process supervision, and memory stress testing—alongside real-time backend applications using Python, Node.js, and ReactJS. Focused on reliability, debugging, and rigorous testing.",
  location: "India",
  email: "divyanshuchander23@gmail.com",
  github: "https://github.com/divyanshuchander",
  linkedin: "https://linkedin.com/in/divyanshuchander",
  portfolio: "https://divyanshuchander.vercel.app",
  githubUsername: "divyanshuchander",
  // To use a custom high-quality photo instead of the GitHub avatar,
  // place your image in the 'public' folder and update this URL (e.g., "/my-photo.jpg")
  avatarUrl: "/my-photo.jpg",
};

// ─── Education ────────────────────────────────────────────────────────────────
export const education = [
  {
    school: "Jaypee University of Information Technology",
    shortName: "JUIT",
    degree: "B.Tech, Computer Science & Engineering",
    period: "2022 – 2026",
    location: "Solan, India",
    highlights: ["CGPA: 8.41", "Qualified GATE 2026 (CS & IT)"],
  },
  {
    school: "Army Public School",
    shortName: "APS",
    degree: "CBSE Class XII — 93.6%",
    period: "2021",
    location: "Chandimandir Cantt, India",
    highlights: [],
  },
];

// ─── Experience ───────────────────────────────────────────────────────────────
export const experience = [
  {
    company: "HCLTech",
    logo: "/hcltech-logo.svg",
    period: "Sep 2026 – Present",
    roles: [
      {
        role: "Senior Software Engineer",
        period: "Dec 2026 – Present",
        current: true,
        description: "Embedded Systems & Network Engineering",
      },
      {
        role: "Trainee",
        period: "Sep 2026 – Dec 2026",
        current: false,
        description: "Embedded Systems & Network Engineering",
        skills: ["Engineering and Software Development"],
      },
    ],
  },
];

// ─── Skills ───────────────────────────────────────────────────────────────────
export const skills = {
  languages: [
    "C",
    "C++",
    "Python",
    "JavaScript",
    "TypeScript",
    "Java",
    "SQL",
    "Bash",
  ],
  backend: ["Node.js", "Express", "Flask", "REST APIs"],
  web: ["ReactJS", "HTML", "CSS", "Tailwind CSS"],
  tools: [
    "Git",
    "GitHub",
    "Docker",
    "Postman",
    "Burp Suite",
    "Wireshark",
  ],
  platforms: ["Linux", "macOS", "Windows"],
  core: [
    "Data Structures & Algorithms",
    "Object-Oriented Design",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
    "Cloud Computing",
  ],
};

// ─── Projects ─────────────────────────────────────────────────────────────────
export const projects = [
  {
    title: "ECU Process Supervisor",
    subtitle: "Linux Process Supervision & Recovery Tool",
    year: "2026",
    stack: ["C", "Linux", "POSIX Signals", "GoogleTest", "Valgrind", "Cppcheck"],
    description:
      "Linux process supervisor in C that loads service configs, monitors child processes, restarts crashes up to configured limits, and handles SIGINT/SIGTERM shutdowns with a live terminal dashboard. Built with MISRA-oriented flags and validated with GoogleTest, gcov, cppcheck, and Valgrind.",
    github: "https://github.com/divyanshuchander/ECU-Process-Supervisor",
    featured: true,
  },
  {
    title: "IRCTC Tatkal Memory Stress Testing",
    subtitle: "Concurrent Booking & OOM Testing Engine",
    year: "2026",
    stack: ["C11", "POSIX Threads", "GoogleTest", "Valgrind", "Cppcheck", "Linux"],
    description:
      "C11 and POSIX-threads engine simulating high-contention seat booking to analyze memory behavior under load. Features a bounded FIFO queue, deterministic OOM injection with rollback, and /proc memory sampling. Validated with GoogleTest, gcov, cppcheck, and Valgrind.",
    github:
      "https://github.com/divyanshuchander/IRCTC-Tatkal-Memory-Stress-Testing",
    featured: true,
  },
  {
    title: "Oikode",
    subtitle: "Real-Time Collaborative Code Editor",
    year: "2025",
    stack: ["React", "TypeScript", "Node.js", "Express", "Socket.IO"],
    description:
      "Real-time collaborative web application enabling multiple users to write, edit, and execute code simultaneously. Live synchronization of files, cursors, chat, and whiteboard actions via WebSockets. Sandboxed multi-language execution across 40+ languages with real-time I/O.",
    github: "https://github.com/divyanshuchander/CollabCode-MajorProject",
    live: "https://oikode.vercel.app",
    featured: true,
  },
  {
    title: "AutoNotes",
    subtitle: "AI Media Summarization Tool",
    year: "2025",
    stack: ["Python", "Flask", "JavaScript", "FFmpeg", "YouTube API"],
    description:
      "Full-stack application to generate concise summaries from YouTube videos and local media files. RESTful APIs for media ingestion, transcription, and summarization with optimized speech-to-text pipelines.",
    github: "https://github.com/divyanshuchander/AutoNotes",
    featured: true,
  },
  {
    title: "Student DB System",
    subtitle: "Database Management Application",
    year: "2024",
    stack: ["Python", "MySQL", "SQL"],
    description:
      "Python and MySQL application to manage student records with robust schemas, SQL queries supporting full CRUD operations, and backend validation for data integrity.",
    github:
      "https://github.com/divyanshuchander/Student-Database-Management-Project",
    featured: false,
  },
];

// ─── Honors & Achievements ────────────────────────────────────────────────────
export const honors = [
  {
    title: "Smart India Hackathon 2023",
    position: "Top 5 Teams",
    level: "National Level — Selection Round",
    year: "2023",
    color: "gold",
  },
  {
    title: "Qriosity — ACM Technical Competition",
    position: "1st Place (2024) · 2nd Place (2023)",
    level: "University Level — 50+ participants",
    year: "2023–24",
    color: "indigo",
  },
  {
    title: "Hache 3.0 — ACM Cybersecurity CTF",
    position: "3rd Place",
    level: "University Level — 24-hour Capture The Flag",
    year: "2023",
    color: "slate",
  },
];

// ─── Resume ───────────────────────────────────────────────────────────────────
export const resume = {
  pdfPath: "/resume.pdf",
  lastUpdated: "June 2026",
};

// ─── Blog ─────────────────────────────────────────────────────────────────
// Add your Medium username (or other RSS feed URL) below.
// The blog section will auto-fetch and display your latest posts.
export const blog = {
  // Your Medium username — change this to your actual Medium handle
  mediumUsername: "divyanshuchander",
  // Posts to show on the portfolio
  maxPosts: 4,
  // Fallback: shown when RSS fetch fails — keeps real articles visible
  // Update these whenever you publish new posts on Medium
  placeholders: [
    {
      title: "Traditional C Strings Can Cause Unwanted Security Issues!",
      subtitle:
        "A deep dive into how classic C string handling leads to buffer overflows, memory corruption, and real-world vulnerabilities.",
      link: "https://divyanshuchander.medium.com/traditional-c-strings-can-cause-unwanted-programming-security-issues-68a198505fcc",
      date: "2026-08-25",
    },
    {
      title: "Why fopen() Smokes open(): A Deep Dive into C File I/O",
      subtitle:
        "Comparing the POSIX open() syscall with the C standard library fopen() — buffering, portability, and when to use which.",
      link: "https://divyanshuchander.medium.com/why-fopen-smokes-open-a-deep-dive-into-c-file-i-o-b7d8b83ecd5e",
      date: "2026-08-18",
    },
    {
      title: 'The \u201cHello World\u201d Illusion: Why Human Learning is a Breadth-First Search',
      subtitle:
        "Using graph traversal as a lens to understand how we learn — from abstraction layers in C to the BFS structure of human education.",
      link: "https://divyanshuchander.medium.com/the-hello-world-illusion-why-human-learning-is-a-breadth-first-search-e8c5b693ef59",
      date: "2026-08-17",
    },
  ],
};
