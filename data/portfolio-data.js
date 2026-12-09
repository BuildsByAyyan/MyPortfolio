/**
 * Portfolio content configuration for Ayyan Amir.
 *
 * HOW TO ADD PROJECTS BEHIND ANY DOOR:
 * Find the matching door in `doors` below and add project objects to its `projects` array.
 * Each project supports:
 * {
 *   id: "unique-slug",
 *   type: "WEBSITE BUILD",          // Micro uppercase label
 *   subtitle: "Personal project",   // Short secondary label
 *   title: "Project Title",
 *   description: "1–2 sentence summary of what it does and why you built it.",
 *   tags: ["HTML/CSS", "JavaScript", "AI"],
 *   liveUrl: "https://...",         // Optional live link
 *   repoUrl: "https://github.com/BuildsByAyyan/...", // Optional GitHub link
 *   image: "./assets/project-preview.png" // Optional screenshot for the iMac mockup
 * }
 */
window.PORTFOLIO_DATA = {
  identity: {
    name: "Ayyan Amir",
    shortName: "Ayyan",
    statusBadge: "AI Developer",
    roles: [
      "AI Developer",
      "Web Developer",
      "App Developer",
      "Graphic Designer",
      "C++ Coder",
    ],
    availability: "AVAILABLE FOR WORK",
    location: "FAISALABAD, PAKISTAN",
    email: "queriesforayyan@gmail.com",
    portrait: "./assets/portrait-cutout.png",
    socials: [
      {
        label: "LinkedIn",
        handle: "in/ayyan-amir",
        url: "https://www.linkedin.com/in/ayyan-amir-40a46044b/",
      },
      {
        label: "GitHub",
        handle: "BuildsByAyyan",
        url: "https://github.com/BuildsByAyyan",
      },
      {
        label: "Reddit",
        handle: "u/ayyan_5217",
        url: "https://www.reddit.com/user/ayyan_5217/",
      },
    ],
  },

  doors: [
    {
      slug: "web-development",
      title: "Web Development",
      color: "#2B5082",
      colorDark: "#1E3A61",
      tagline: "Responsive, fast websites built from layout to live launch.",
      pageSubtitle:
        "From structured layouts and interactive front-ends to clean deployment on the web.",
      deliverables: [
        "Discovery & page structure",
        "Responsive UI & visual design",
        "Modern front-end development",
        "Performance & SEO basics",
        "Deployment & ongoing updates",
      ],
      projects: [],
    },
    {
      slug: "app-development",
      title: "App Development",
      color: "#534B5E",
      colorDark: "#3B3544",
      tagline: "Clean, practical applications built around real user workflows.",
      pageSubtitle:
        "Thoughtful interfaces, reliable logic, and smooth everyday usability.",
      deliverables: [
        "Concept & user flows",
        "Cross-platform UI layout",
        "Core feature engineering",
        "State & API integration",
        "Testing & release prep",
      ],
      projects: [],
    },
    {
      slug: "cpp-development",
      title: "C++ Development",
      color: "#7C9A76",
      colorDark: "#5A7455",
      tagline: "Structured, performance-minded C++ and object-oriented systems.",
      pageSubtitle:
        "Problem-solving grounded in clean object-oriented design, labs, and logic.",
      deliverables: [
        "Object-oriented architecture",
        "Data structures & algorithms",
        "Clean modular C++ code",
        "Debugging & memory discipline",
        "Console & systems utilities",
      ],
      projects: [],
    },
    {
      slug: "graphic-design",
      title: "Graphic Design",
      color: "#B86631",
      colorDark: "#8D4C22",
      tagline: "Sharp visual assets, presentations, and brand graphics that communicate clearly.",
      pageSubtitle:
        "Turning technical ideas and brand stories into crisp, easy-to-follow visuals.",
      deliverables: [
        "Visual identity & layouts",
        "Social & promotional graphics",
        "Technical presentation decks",
        "Typography & color systems",
        "Print & web-ready exports",
      ],
      projects: [],
    },
  ],

  story: [
    {
      year: "2026",
      dateRange: "AUG 2026 – NOW",
      title: "BS Artificial Intelligence",
      org: "FAST NUCES, Chiniot-Faisalabad Campus",
      summary:
        "Started my degree in Artificial Intelligence—the first place where my interest in computers found a clear direction. Currently sharpening object-oriented programming in labs and exploring how AI is applied in real projects.",
      highlights: [
        "Object-Oriented Programming",
        "C++ Labs",
        "Applied AI Foundations",
      ],
    },
    {
      year: "2026",
      dateRange: "FALL 2026",
      title: "AI, Cloud & VR Research Presentations",
      org: "FAST NUCES · ICT & Academic Projects",
      summary:
        "Wrote a technical report on how AI is used in games, built a clear presentation explaining how cloud storage works for everyday audiences, and presented a research paper on virtual dream reliving examining the overlap of AI, VR, and human behavior.",
      highlights: [
        "AI in Games Report",
        "Cloud Storage Explainer",
        "Virtual Dream Reliving Paper",
      ],
    },
    {
      year: "2024",
      dateRange: "2024 – 2026",
      title: "Intermediate in Computer Science (ICS)",
      org: "KIPS College · A+ Grade",
      summary:
        "Finished with an A+ grade. Deepened my programming fundamentals and learned through group assignments that clearly explaining an idea to a teammate is often harder—and just as important—as having it.",
      highlights: ["A+ Grade", "Team Communication", "Problem Solving"],
    },
    {
      year: "2022",
      dateRange: "2022 – 2024",
      title: "Matriculation in Computer Science",
      org: "The Educators · A+ Grade",
      summary:
        "Finished with an A+ grade. This is where my curiosity for computing started—writing my first programs and discovering how much I enjoy working through a problem until it finally runs.",
      highlights: ["A+ Grade", "First Programs", "Debugging Mindset"],
    },
  ],

  bioNote: {
    eyebrow: "Where I am right now",
    text: "I'm still early, and I'd rather say so than pretend otherwise. What I can offer right now is steady practice, comfort with Microsoft Office and Excel, and a habit of turning technical topics into something other people can follow. What I want next is to build real projects, learn machine learning properly, and find people to build them with.",
  },
};
