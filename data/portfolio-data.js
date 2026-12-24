/**
 * Portfolio content configuration for Ayyan Amir.
 *
 * HOW TO ADD PROJECTS BEHIND ANY DOOR:
 * Find the matching door in `doors` below and add project objects to its `projects` array.
 * Each project supports:
 * {
 *   id: "unique-slug",
 *   type: "WEBSITE BUILD",
 *   subtitle: "Personal project",
 *   title: "Project Title",
 *   description: "1–2 sentence summary of what it does and why you built it.",
 *   tags: ["HTML/CSS", "JavaScript", "AI"],
 *   liveUrl: "https://...",
 *   repoUrl: "https://github.com/BuildsByAyyan/...",
 *   image: "./assets/project-preview.png"
 * }
 */
window.PORTFOLIO_DATA = {
  identity: {
    name: "Ayyan Amir",
    shortName: "Ayyan",
    statusBadge: "Currently at Fast Nuces",
    roles: [
      "AI Developer",
      "Web Developer",
      "App Developer",
      "Graphic Designer",
      "C++ Coder",
    ],
    availability: "Student at Fast",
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
      {
        label: "X",
        handle: "@ayyan5217",
        url: "https://x.com/ayyan5217",
      },
    ],
  },

  doors: [
    {
      slug: "web-development",
      title: "Web Development",
      plateLabel: "WEB DEVELOPER",
      color: "#22304a",
      colorDark: "#1c2840",
      tagline: "Responsive, fast websites built from layout to live launch.",
      pageSubtitle:
        "Websites, landing pages and interactive web apps, built end to end: from layout and interaction to responsive front-end and live launch.",
      deliverables: [
        "Discovery & page structure",
        "Responsive UI & visual design",
        "Modern front-end development",
        "Performance & SEO basics",
        "Deployment & ongoing updates",
      ],
      projects: [
        {
          id: "velora",
          type: "E-COMMERCE · LIVE",
          subtitle: "Luxury apparel storefront · buildsbyayyan.github.io/Velora",
          title: "VELORA",
          description:
            "A multi-page modern luxury apparel storefront built for menswear, womenswear, winter edits, and accessories—complete with frosted-glass navigation, live search, wishlist, and slide-out shopping bag.",
          tags: ["E-commerce UI", "Responsive build", "Cart & wishlist"],
          liveUrl: "https://buildsbyayyan.github.io/Velora/",
          image: "./assets/project-velora.jpg",
        },
        {
          id: "my-portfolio",
          type: "PORTFOLIO · LIVE",
          subtitle: "Interactive personal site · buildsbyayyan.github.io/MyPortfolio",
          title: "Ayyan Amir Portfolio",
          description:
            "Zero-framework interactive portfolio built in pure HTML, CSS, and vanilla JavaScript featuring a spring-physics Light/Dark pull cord, 3D role flip-calendar, four discipline doors, mechanical keycap deck, and print-ready A4 resume.",
          tags: ["Design & build", "3D interactions", "Vanilla JS"],
          liveUrl: "https://buildsbyayyan.github.io/MyPortfolio/",
          image: "./assets/project-myportfolio.jpg",
        },
        {
          id: "olirm",
          type: "AI PRODUCT · LIVE",
          subtitle: "AI agent showcase & portal · olirm.pages.dev",
          title: "Olirm",
          description:
            "Interactive product website for Olirm, a voice-controlled Windows AI desktop agent and study tutor—featuring a draggable 3D jelly mascot, dynamic role-based color theming across 6 specialist modes, and interactive team splitting.",
          tags: ["Interactive 3D", "Dynamic theming", "Product launch"],
          liveUrl: "https://olirm.pages.dev/",
          image: "./assets/project-olirm.jpg",
        },
      ],
    },
    {
      slug: "app-development",
      title: "App Development",
      plateLabel: "APP DEVELOPER",
      color: "#4a3540",
      colorDark: "#3f2d37",
      tagline: "Clean, practical applications built around real user workflows.",
      pageSubtitle:
        "Desktop utilities, voice-first AI agents, and practical applications designed around everyday workflows and responsive interaction.",
      deliverables: [
        "Concept & user flows",
        "Cross-platform UI layout",
        "Core feature engineering",
        "State & API integration",
        "Testing & release prep",
      ],
      projects: [
        {
          id: "olirm-app",
          type: "AI DESKTOP APP · LIVE",
          subtitle: "Voice-controlled Windows AI agent & translator · olirm.pages.dev",
          title: "Olirm",
          description:
            "A voice-first Windows AI desktop agent, real-time Roman Urdu & English translator, and study companion—complete with live call mode, specialist role morphing, Windows tool automation, and persistent local memory.",
          tags: ["Voice AI Agent", "Live Translator", "Windows Desktop"],
          liveUrl: "https://olirm.pages.dev/",
          image: "./assets/app-olirm.jpg",
        },
      ],
    },
    {
      slug: "cpp-development",
      title: "C++ Development",
      plateLabel: "C++ DEVELOPER",
      color: "#7a8670",
      colorDark: "#66705d",
      tagline: "Structured, performance-minded C++ and object-oriented systems.",
      pageSubtitle:
        "Console games, object-oriented architectures, and structured C++ builds crafted with clean logic and file I/O.",
      deliverables: [
        "Object-oriented architecture",
        "Data structures & algorithms",
        "Clean modular C++ code",
        "Debugging & memory discipline",
        "Console & systems utilities",
      ],
      projects: [
        {
          id: "circuit-cascade",
          type: "C++ CONSOLE GAME · GITHUB",
          subtitle: "8×8 grid puzzle with cascades & file I/O · github.com/BuildsByAyyan/CircuitCascade",
          title: "Circuit Cascade",
          description:
            "A console-based C++ puzzle game where players rotate and swap wire tiles on an 8×8 ANSI-colored grid to route power from sources to batteries—featuring 3 levels, up to 10-stage cascading chain reactions, hints, and persistent top-5 high scores.",
          tags: ["C++ & File I/O", "8×8 Grid Logic", "ANSI Console UI"],
          repoUrl: "https://github.com/BuildsByAyyan/CircuitCascade",
          video: "./assets/cpp-circuit-cascade.mp4",
          poster: "./assets/cpp-circuit-cascade-poster.jpg",
        },
      ],
    },
    {
      slug: "graphic-design",
      title: "Graphic Design",
      plateLabel: "GRAPHIC DESIGNER",
      color: "#a4552c",
      colorDark: "#8c4826",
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
      isNow: true,
      glowRgb: "122, 134, 112",
      glowRgbAlt: "34, 48, 74",
      title: "BS Artificial Intelligence",
      org: "FAST NUCES, Chiniot-Faisalabad Campus",
      bullets: [
        "Started my Artificial Intelligence degree—the first place where my interest in computers found a clear direction.",
        "Sharpening object-oriented programming in C++ labs and turning coursework into practical experiments.",
        "Exploring how machine learning and intelligent systems connect to real-world workflows.",
      ],
    },
    {
      year: "2026",
      dateRange: "FALL 2026",
      isNow: false,
      glowRgb: "164, 85, 44",
      glowRgbAlt: "74, 53, 64",
      title: "AI, Cloud & VR Research Presentations",
      org: "FAST NUCES · ICT & Academic Projects",
      bullets: [
        "Wrote a technical report examining how Artificial Intelligence powers modern games.",
        "Built a clear visual presentation explaining how cloud storage works for non-technical audiences.",
        "Presented a research paper on virtual dream reliving—my first look at how AI, VR, and human behavior overlap.",
      ],
    },
    {
      year: "2024",
      dateRange: "2024 – 2026",
      isNow: false,
      glowRgb: "34, 48, 74",
      glowRgbAlt: "122, 134, 112",
      title: "Intermediate in Computer Science (ICS)",
      org: "KIPS College · A+ Grade",
      bullets: [
        "Completed intermediate studies in Computer Science with an A+ grade.",
        "Learned through group assignments that explaining an idea clearly to a teammate is often harder—and just as important—as having it.",
      ],
    },
    {
      year: "2022",
      dateRange: "2022 – 2024",
      isNow: false,
      glowRgb: "74, 53, 64",
      glowRgbAlt: "164, 85, 44",
      title: "Matriculation in Computer Science",
      org: "The Educators · A+ Grade",
      bullets: [
        "Finished matriculation in Computer Science with an A+ grade.",
        "Wrote my very first programs and discovered how much I enjoy working through a stubborn bug until it finally runs.",
      ],
    },
  ],

  bioNote: {
    eyebrow: "WHERE I AM RIGHT NOW",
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
        accent: "#22304a",
        category: "LANGUAGE · KEY [2]",
        summary:
          "Responsive grid systems, container queries, 3D tactile transforms, and smooth Light/Dark theming.",
        snippet:
          ".keycap:active { transform: translateY(5px);\n  box-shadow: 0 2px 0 var(--keycap-skirt); }",
      },
      {
        id: "java",
        label: "JAVA",
        hotkey: "3",
        accent: "#a4552c",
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
        accent: "#7a8670",
        category: "LANGUAGE · KEY [4]",
        summary:
          "Scripting, automation, and the core foundation for my BS Artificial Intelligence & machine learning path.",
        snippet:
          "def learn_ai(practice: int) -> str:\n    return f\"building step {practice}\"",
      },
      {
        id: "c",
        label: "C",
        hotkey: "5",
        accent: "#4a3540",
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
        accent: "#22304a",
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
        accent: "#22304a",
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
          "Version control, repositories, and shipping live static sites cleanly.",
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
        accent: "#a4552c",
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
        accent: "#5A7455",
        category: "APPLICATION · ANALYTICS",
        summary:
          "Organizing datasets, formulas, tables, and structured calculations for everyday workflows.",
        workflowNote: "Spreadsheets · Formulas · Clean data tables",
        iconKey: "excel",
      },
    ],
  },
};
