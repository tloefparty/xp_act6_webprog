import { Project, Experience, Comment, ProfileInfo } from '../types';

export const PERSONAL_INFO: ProfileInfo = {
  name: "Sophia Ysabel M. Juan",
  shortName: "Sophia Juan",
  role: "2nd-Year IT Student & Creative Technologist",
  institution: "Asia Pacific College",
  institutionAcronym: "APC",
  program: "Bachelor of Science in Information Technology",
  specialization: "Web & Interactive Software Systems",
  location: "Metro Manila, Philippines",
  email: "sophiaysabeljuan@gmail.com",
  github: "https://github.com/sophiajuan",
  linkedin: "https://linkedin.com/in/sophia-ysabel-juan",
  status: "Available for internships, collaborative UGC projects & hackathons",
  avatarUrl: "/src/assets/images/sophia_profile_portrait_1791873202614.jpg",
  bio: "2nd-year Information Technology student at Asia Pacific College with an insatiable enthusiasm for interactive front-end mechanics, playful user experiences, and creative tech. Dedicated to harmonizing tactile retro hardware vibes (like virtual pet handhelds!) with sleek, high-performing web engineering.",
  aboutExtended: [
    "At Asia Pacific College, I study core computer science principles—algorithms, relational databases, object-oriented systems, and software engineering methodologies—while translating them into interactive digital artifacts.",
    "Beyond writing clean TypeScript and React components, I explore 3D modeling, pixel sprite animation, and user-generated content (UGC) modding. My digital companion, Pixel Tomago, represents my design philosophy: software should be responsive, memorable, and full of life."
  ],
  traits: [
    "Asia Pacific College IT",
    "Creative Technologist",
    "Pixel Art & Sprites",
    "UGC Systems",
    "Framer Motion Enthusiast",
    "Cat Companion Mom"
  ]
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "RetroTamago Virtual Pet Engine",
    category: "Tech",
    description: "Interactive draggable virtual pet companion with mood computation, need decay systems, synthesized 8-bit web audio, and pixel sprite shaders.",
    problem: "Most developer portfolios feel static, corporate, and forgettable without tangible tactile interaction.",
    solution: "Engineered a persistent, physics-enabled Tamagotchi popup inspired by retro 90s handhelds with live stat meters (Happiness, Hunger, Energy) and interactive clicking gestures.",
    techStack: ["React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Web Audio API"],
    features: [
      "Smooth draggable popup with viewport collision bounds",
      "Dynamic needs simulation with minimum/maximum clamping (0-100)",
      "Pixel sprite animations with expressive emerald-green cat eyes",
      "Low-latency 8-bit sound effects using native Web Audio API"
    ],
    imageUrl: "/src/assets/images/project_tamago_engine_1791873211223.jpg",
    date: "2026",
    featured: true
  },
  {
    id: "proj-2",
    title: "APC Campus Nav & Room Pulse",
    category: "Tech",
    description: "Interactive laboratory and lecture hall lookup tool tailored for Asia Pacific College students to track laboratory schedules and open study rooms.",
    problem: "University lab schedules and room assignments across multi-story academic buildings frequently shift, confusing freshmen.",
    solution: "Designed a clean, lightweight campus map explorer with live search filtering by course code, professor, and computer lab equipment specs.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Express", "Vite"],
    features: [
      "Instant laboratory station availability checker",
      "Search by subject code (e.g. IT101, PROG202, WEBDEV)",
      "Clean high-contrast floor breakdown with zero latency",
      "Mobile-friendly quick lookup mode"
    ],
    imageUrl: "/src/assets/images/project_campus_nav_1791873205347.jpg",
    date: "2025",
    featured: true
  },
  {
    id: "proj-3",
    title: "PixelVault: UGC Sprite Packer & Exporter",
    category: "Tech",
    description: "Browser-based tool for game creators and modders to pack loose sprite frames into optimized texture sheets with instant JSON manifests.",
    problem: "Indie pixel artists and UGC creators waste excessive hours manually aligning sprite frames in bloated desktop software.",
    solution: "Created an in-browser drag-and-drop packer using HTML5 Canvas API that automatically packs sprites, strips alpha gutters, and exports JSON metadata.",
    techStack: ["HTML5 Canvas API", "React", "TypeScript", "Tailwind CSS"],
    features: [
      "Drag-and-drop batch PNG upload with real-time preview",
      "Power-of-two texture packing algorithm",
      "Export ready-to-use sprite sheets and CSS/JSON coordinate manifests",
      "Pixel-perfect nearest-neighbor zoom viewport"
    ],
    imageUrl: "/src/assets/images/project_pixel_packer_1791873206160.jpg",
    date: "2025",
    featured: true
  },
  {
    id: "proj-4",
    title: "DevSprint Minimalist Student Taskboard",
    category: "Tech",
    description: "Keyboard-driven project management board tailored for college IT teams during capstone sprints and midterm hackathons.",
    problem: "Standard project management suites have overwhelming cognitive overhead and slow loading times.",
    solution: "Built a stripped-down, keyboard-navigable markdown Kanban board with milestone checklists and Git commit tag linking.",
    techStack: ["React", "Express", "PostgreSQL / JSON DB", "Tailwind CSS"],
    features: [
      "Vim-style and standard keyboard shortcuts for task sorting",
      "Markdown descriptions with syntax highlighting",
      "Light/Dark/Greyscale contrast themes",
      "Local and server state synchronization"
    ],
    date: "2024",
    featured: false
  },
  {
    id: "art-1",
    title: "Pixel Cat: Expressive Mascot Sprite Sheet",
    category: "Arts",
    description: "Complete character design and sprite animations for the gray feline mascot featuring striking luminous white-green eyes.",
    tools: ["Aseprite", "Clip Studio Paint", "Photoshop"],
    features: [
      "Idle breathing, blinking, purring, and ear flick cycles",
      "Reaction animations: cheerful bounce, eating nom-nom, snooze nap",
      "Custom 16x16 and 32x32 pixel matrices",
      "Strict retro 4-shade grayscale palette with emerald-green eye accents"
    ],
    date: "2026",
    featured: true
  },
  {
    id: "art-2",
    title: "APC Rams Cybernetic Emblem Redesign",
    category: "Arts",
    description: "Modernized conceptual emblem for the Asia Pacific College Rams with sleek angular geometry and brutalist typography.",
    tools: ["Blender 3D", "Photoshop", "Figma"],
    features: [
      "Low-poly hard-surface 3D render with ambient occlusion",
      "Vector badge system for print and screen",
      "Monochromatic and high-contrast colorways"
    ],
    date: "2025",
    featured: true
  },
  {
    id: "art-3",
    title: "Midnight Shinjuku: 64x64 Pixel Cityscape",
    category: "Arts",
    description: "Dithered isometric slice of a rainy street alleyway exploring wet asphalt reflections, retro neon signs, and quiet night ambience.",
    tools: ["Aseprite", "Photoshop"],
    features: [
      "Hand-crafted pixel dithering and puddle reflection highlights",
      "Animated dripping rain droplet loops",
      "Strict 24-color retro palette restriction"
    ],
    imageUrl: "/src/assets/images/project_pixel_cityscape_1791873205483.jpg",
    date: "2025",
    featured: false
  },
  {
    id: "art-4",
    title: "Pocket Console UI System & Iconography",
    category: "Arts",
    description: "A comprehensive design system recreating the nostalgic ergonomics of early 90s handheld gaming consoles.",
    tools: ["Figma", "Illustrator"],
    features: [
      "Custom vector D-pad, concave/convex button styles, and shell bevels",
      "Authentic dot-matrix LCD font pairings and battery level icons",
      "Chassis color variations: Arctic Gray, Charcoal Slate, Classic Bone"
    ],
    date: "2024",
    featured: false
  }
];

export const INITIAL_EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    role: "APC Collegiate Hackathon 2024 Finalist",
    organization: "Asia Pacific College Innovation Center",
    period: "2024 — 2025",
    location: "Makati City, Metro Manila",
    description: "Collaborated in an intensive 48-hour sprint building real-time student collaboration and campus utility applications.",
    bullets: [
      "Designed and deployed the front-end interface in under 24 hours using React and Tailwind CSS.",
      "Awarded Best Collegiate UI Innovation for accessible and tactile interaction design.",
      "Coordinated live demonstrations for faculty and industry panelists."
    ],
    type: "education",
    badge: "Hackathon Finalist",
    imageUrl: "/src/assets/images/event_hackathon_apc_1791874297737.jpg",
    highlights: "48-Hour Sprint · Built Real-time Collegiate Web Platform"
  },
  {
    id: "exp-2",
    role: "Asia Pacific Tech Symposium Speaker / Delegate",
    organization: "APC Dev Society & Computing Faculty",
    period: "2025",
    location: "Asia Pacific College Auditorium",
    description: "Participated and showcased student prototypes on tactile web interfaces and virtual pet state management engines.",
    bullets: [
      "Presented live demonstration of the RetroTamago virtual pet architecture.",
      "Engaged in technical roundtables on modern TypeScript, state machines, and Web Audio API.",
      "Represented 2nd-year IT student cohort in collegiate symposium panels."
    ],
    type: "leadership",
    badge: "Tech Symposium",
    imageUrl: "/src/assets/images/event_tech_symposium_1791874298675.jpg",
    highlights: "Keynote Showcase on Tactile Web Interfaces & Audio Engines"
  },
  {
    id: "exp-3",
    role: "Interactive Computing Laboratory Sprint Lead",
    organization: "APC Advanced Web Systems Lab",
    period: "2025 — Present",
    location: "Asia Pacific College Lab 304",
    description: "Led term laboratory sprints researching responsive web performance, canvas rendering optimization, and database normalization.",
    bullets: [
      "Spearheaded component library architecture across multi-student term teams.",
      "Achieved sub-100ms response benchmarks for collegiate schedule lookups.",
      "Mentored 1st-year IT students on Git workflows and TypeScript best practices."
    ],
    type: "project",
    badge: "Collegiate Lab Sprint",
    imageUrl: "/src/assets/images/event_computing_lab_1791874301182.jpg",
    highlights: "Sub-100ms Web Performance Benchmarks & Team Mentorship"
  },
  {
    id: "exp-4",
    role: "Creative Game Jam & UGC Workshop",
    organization: "Indie Creator Collective & APC Arts",
    period: "2024 — 2026",
    location: "Metro Manila / Remote",
    description: "Hands-on creative workshop exploring pixel art sprite pipelines, texture packing algorithms, and user-generated modding systems.",
    bullets: [
      "Created PixelVault sprite packer and released open-source sprite sheets in Aseprite.",
      "Conducted workshops on 4-shade retro grayscale palette constraints.",
      "Collaborated with game developers on tactile audio synthesis and nostalgic mechanics."
    ],
    type: "work",
    badge: "Creative Workshop",
    imageUrl: "/src/assets/images/event_gamejam_ugc_1791874300486.jpg",
    highlights: "Pixel Sprite Pipelines & Open-Source UGC Asset Tools"
  }
];

export const INITIAL_COMMENTS: Comment[] = [
  {
    id: "comm-1",
    name: "Miguel Santos",
    handle: "msantos_apc",
    avatarSeed: "ram",
    message: "The Tamagotchi cat on the right is so adorable! Love seeing APC students push the boundaries of creative front-end design. Keep it up Sophia!",
    timestamp: "2026-03-28T14:32:00Z",
    approved: true
  },
  {
    id: "comm-2",
    name: "Andrea Ramos",
    handle: "andrea_dev",
    avatarSeed: "pixel",
    message: "Fed your cat and now he won't stop purring 😺 The retro 3-way theme switch is super clean and the typography looks top tier.",
    timestamp: "2026-04-02T09:15:00Z",
    approved: true
  },
  {
    id: "comm-3",
    name: "Prof. Kenneth David",
    handle: "faculty_apc",
    avatarSeed: "scholar",
    message: "Impressive attention to software architecture, state encapsulation, and tactile UI details. Excellent portfolio Sophia!",
    timestamp: "2026-04-08T18:45:00Z",
    approved: true
  }
];

export const TECH_STACK = [
  { name: "React 19", category: "Framework", level: 92, note: "Hooks, Concurrency, Custom State" },
  { name: "TypeScript", category: "Language", level: 90, note: "Strict Typing, Generics, Interfaces" },
  { name: "Tailwind CSS", category: "Styling", level: 95, note: "Theme Variables, Responsive Layouts" },
  { name: "Next.js", category: "Full-Stack", level: 82, note: "App Router, Server Actions, SSR" },
  { name: "Framer Motion", category: "Animation", level: 90, note: "Spring Physics, Drag & Drop, Gestures" },
  { name: "Node.js & Express", category: "Backend", level: 85, note: "RESTful Endpoints, Middleware, Auth" },
  { name: "PostgreSQL", category: "Database", level: 80, note: "Relational Schemas, Queries, Indexing" },
  { name: "Python", category: "Language", level: 82, note: "Data Structures, Scripting, Automation" },
  { name: "Vite", category: "Tooling", level: 94, note: "Bundling, HMR Optimization, Config" },
  { name: "Web Audio API", category: "Audio", level: 88, note: "Oscillators, Gains, 8-Bit Synthesizers" },
  { name: "Figma", category: "Design", level: 92, note: "Design Systems, Auto-layout, Wireframes" },
  { name: "Aseprite", category: "Pixel Art", level: 95, note: "Spritesheets, Frame Timing, Palettes" },
  { name: "Blender 3D", category: "3D Art", level: 75, note: "Hard-surface Low-poly, Lighting, Bakes" },
  { name: "Adobe Photoshop", category: "Design", level: 88, note: "Compositing, Textures, Color Correction" },
  { name: "Git & GitHub", category: "DevOps", level: 90, note: "Version Control, Pull Requests, CI/CD" }
];
