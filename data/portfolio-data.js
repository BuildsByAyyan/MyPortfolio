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

  stack: {
    languages: [
      {
        id: "html",
        label: "HTML",
        hotkey: "1",
        accent: "#C65D3B",
        category: "LANGUAGE · KEY [1]",
        summary:
          "Semantic structure, accessible landmarks, and clean document markup for fast web experiences.",
        snippet:
          "<section id=\"stack\" aria-label=\"Languages &amp; Toolkit\">\n  <kbd class=\"keycap\">HTML5</kbd>\n</section>",
      },
      {
        id: "css",
        label: "CSS",
        hotkey: "2",
        accent: "#2B5082",
        category: "LANGUAGE · KEY [2]",
        summary:
          "Responsive grid systems, custom variables, 3D tactile transforms, and smooth Light/Dark theming.",
        snippet:
          ".keycap:active { transform: translateY(5px);\n  box-shadow: 0 2px 0 var(--keycap-skirt); }",
      },
      {
        id: "java",
        label: "JAVA",
        hotkey: "3",
        accent: "#B86631",
        category: "LANGUAGE · KEY [3]",
        summary:
          "Object-oriented class design, structured problem solving, and cross-platform application foundations.",
        snippet:
          "public record Skill(String name, String focus) {}\nnew Skill(\"Java\", \"OOP & Logic\");",
      },
      {
        id: "python",
        label: "PYTHON",
        hotkey: "4",
        accent: "#7C9A76",
        category: "LANGUAGE · KEY [4]",
        summary:
          "Scripting, automation, and the foundation for my BS Artificial Intelligence & machine learning path.",
        snippet:
          "def learn_ai(practice: int) -> str:\n    return f\"building step {practice}\"",
      },
      {
        id: "c",
        label: "C",
        hotkey: "5",
        accent: "#534B5E",
        category: "LANGUAGE · KEY [5]",
        summary:
          "Low-level memory awareness, pointers, loops, and core algorithmic thinking from the ground up.",
        snippet:
          "int main(void) {\n  printf(\"Clean logic, byte by byte.\\n\");\n}",
      },
      {
        id: "cpp",
        label: "C++",
        hotkey: "6",
        accent: "#3B6A9C",
        category: "LANGUAGE · KEY [6]",
        summary:
          "Object-oriented programming labs at FAST NUCES—classes, encapsulation, and performance-minded code.",
        snippet:
          "class Portfolio { public:\n  void build() { std::cout << \"C++\"; }\n};",
      },
    ],
    applications: [
      {
        id: "canva",
        label: "Canva",
        role: "Visual Design",
        accent: "#2E8B99",
        category: "APPLICATION · DESIGN",
        summary:
          "Quick layouts, technical presentation decks, and crisp social/brand graphics that anyone can follow.",
        workflowNote: "Decks · Cloud & VR presentations · Brand visuals",
        iconKey: "canva",
      },
      {
        id: "photoshop",
        label: "Photoshop",
        role: "Image Editing",
        accent: "#2B5082",
        category: "APPLICATION · IMAGING",
        summary:
          "Portrait cutouts, compositing, typography treatments, and web-ready visual assets.",
        workflowNote: "Cutouts · Retouching · Graphic compositions",
        iconKey: "photoshop",
      },
      {
        id: "github",
        label: "GitHub",
        role: "Code & Hosting",
        accent: "#4E545C",
        category: "APPLICATION · VERSION CONTROL",
        summary:
          "Version control, repositories, and shipping live static sites directly via GitHub Pages.",
        workflowNote: "github.com/BuildsByAyyan · Git & Pages",
        iconKey: "github",
        url: "https://github.com/BuildsByAyyan",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        role: "Networking",
        accent: "#2B5E96",
        category: "APPLICATION · NETWORK",
        summary:
          "Sharing milestones, connecting with AI & software builders, and open collaboration.",
        workflowNote: "in/ayyan-amir-40a46044b · Open to connect",
        iconKey: "linkedin",
        url: "https://www.linkedin.com/in/ayyan-amir-40a46044b/",
      },
      {
        id: "office",
        label: "MS Office",
        role: "Docs & Slides",
        accent: "#B85735",
        category: "APPLICATION · PRODUCTIVITY",
        summary:
          "Structured academic reports, research summaries, and clear technical documentation.",
        workflowNote: "Word · PowerPoint · Technical reports",
        iconKey: "office",
      },
      {
        id: "excel",
        label: "Excel",
        role: "Data & Sheets",
        accent: "#3D7A57",
        category: "APPLICATION · ANALYTICS",
        summary:
          "Organizing datasets, formulas, tables, and structured calculations for everyday workflows.",
        workflowNote: "Spreadsheets · Formulas · Clean data tables",
        iconKey: "excel",
      },
    ],
  },
};
