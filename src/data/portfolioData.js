export const profile = {
  name: "Rasha Basim",
  brandMark: "RB",
  role: "Full-Stack Developer",
  availability: "Available for freelance & full-time roles",
  heroHeading: "Building Digital Experiences That Matter.",
  heroSubheading:
    "I'm a Full-Stack Developer passionate about building modern, scalable and user-focused web applications.",
  location: "Palakkad, Kerala, India",
  email: "rasha18.dev@gmail.com",
  phone: "+91 77369 52028",
  whatsappNumber: "917736952028",
  linkedin: "https://www.linkedin.com/in/rasha-basim-b8773b3a9",
  github: "https://github.com/rasha18-dev",
  avatar: "/profile-hero.jpg",
};

export const navLinks = [
  { id: "home", title: "Home" },
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "skills", title: "Skills" },
  { id: "contact", title: "Contact" },
];

export const aboutData = {
  heading: "About Me",
  intro:
    "I'm a passionate Full-Stack Developer with 1+ year of professional experience in developing web applications and digital solutions.",
  paragraphs: [
    "My expertise includes building responsive user interfaces, developing RESTful APIs, integrating databases, and creating efficient application workflows.",
    "I enjoy working across the development lifecycle, from understanding requirements and designing interfaces to implementing functionality, testing, and deployment.",
    "I believe great software is built through clean code, thoughtful design, continuous learning, and attention to detail.",
  ],
  approachHeading: "My Approach",
  approachPoints: [
    "Writing clean, maintainable, and reusable code.",
    "Creating responsive and user-friendly interfaces.",
    "Developing efficient backend systems and APIs.",
    "Collaborating with teams to deliver practical solutions.",
    "Continuously learning and improving my technical skills.",
  ],
  highlights: [
    {
      label: "Focus",
      value: "Full-Stack Web Engineering",
      detail: "End-to-end delivery from UI systems to API & database design",
    },
    {
      label: "Current Role",
      value: "Shavztech Solutions",
      detail: "Building production full-stack applications & client platforms",
    },
  ],
};

// Editable experience timeline — update dates, companies, and details as needed.
export const experiences = [
  {
    id: "shavztech",
    company: "Shavztech Solutions",
    role: "Full-Stack Developer",
    duration: "Present (Editable)",
    location: "Remote / On-site",
    summary:
      "Designing and developing full-stack web applications, RESTful services, and responsive client interfaces.",
    responsibilities: [
      "Architect and build responsive frontend interfaces with React, Next.js, and Tailwind CSS.",
      "Develop secure REST APIs, authentication flows, and business logic using Node.js and Express.js.",
      "Design and manage database schemas across MongoDB and PostgreSQL.",
      "Collaborate with cross-functional team members to ship production-ready features on schedule.",
    ],
    contributions: [
      "Delivered modular UI components and reusable API patterns to speed up feature iteration.",
      "Improved application reliability through structured validation, error handling, and clean state management.",
    ],
    technologies: ["React", "Next.js", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "Tailwind CSS"],
  },
  {
    id: "freelance-projects",
    company: "Independent & Collaborative Projects",
    role: "Full-Stack Web Developer",
    duration: "Ongoing (Editable)",
    location: "Kerala, India",
    summary:
      "Building custom web platforms including e-commerce storefronts, learning management systems, and business websites.",
    responsibilities: [
      "Translated product requirements into full-stack architectures with role-based access and responsive layouts.",
      "Integrated payment/cart workflows, booking schedules, and media management.",
      "Deployed and maintained frontend and backend services using modern cloud tooling.",
    ],
    contributions: [
      "Shipped multiple end-to-end web applications from initial wireframe to live deployment.",
    ],
    technologies: ["JavaScript", "React", "Node.js", "Supabase", "MongoDB", "Vercel", "Git"],
  },
  {
    id: "bca-education",
    company: "Bachelor of Computer Applications (BCA)",
    role: "Computer Science & Software Foundations",
    duration: "Completed (Editable)",
    location: "India",
    summary:
      "Built a strong foundation in computer science fundamentals, data structures, databases, and software engineering.",
    responsibilities: [
      "Studied core programming, relational database management systems, and web technologies.",
      "Completed academic software projects focused on practical problem-solving and clean code.",
    ],
    contributions: [
      "Applied theoretical database and software design principles directly into full-stack web projects.",
    ],
    technologies: ["JavaScript", "HTML", "CSS", "PostgreSQL", "Git"],
  },
];

// Editable featured projects — add liveUrl or githubUrl only when available.
export const projects = [
  {
    id: "icrg",
    name: "ICRG Tax & Legal Services",
    domain: "icrg.in",
    category: "Company Registration",
    filterGroup: "Client & Business",
    role: "Full-Stack Developer",
    image: "/projects/icrg.jpg",
    shortDescription:
      "Corporate legal advisory and company registration website offering LLP/company incorporation, GST registration, trademark protection, and statutory compliance services.",
    details:
      "Designed and built a clean, trustworthy digital presence for ICRG Tax & Legal Services LLP, structuring complex corporate compliance and registration offerings into clear, accessible service flows.",
    techStack: ["React", "Next.js", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://www.icrg.in/",
    githubUrl: null,
  },
  {
    id: "globalbean",
    name: "Global Bean",
    domain: "globalbean.in",
    category: "Export & AgTech Platform",
    filterGroup: "Client & Business",
    role: "Web Developer",
    image: "/projects/globalbean.jpg",
    shortDescription:
      "Web platform for an Indian coffee sourcing and export company connecting growers across Coorg, Wayanad, and Chikkamagaluru with international buyers.",
    details:
      "Showcases certified Arabica and Robusta green and roasted coffee offerings, traceable supply chain practices, and planter support services in a modern, responsive layout.",
    techStack: ["React", "JavaScript", "Tailwind CSS", "CSS"],
    liveUrl: "http://www.globalbean.in/",
    githubUrl: null,
  },
  {
    id: "aadhiriyaa",
    name: "Aadhiriyaa Laboratories",
    domain: "aadhiriyaa.com",
    category: "Healthcare & Academy",
    filterGroup: "Client & Business",
    role: "Web Developer",
    image: "/projects/aadhiriyaa.jpg",
    shortDescription:
      "Official web platform for Aadhiriyaa Laboratories & Medical Solutions, presenting clinical diagnostics, molecular pathology, and vocational lab training programs.",
    details:
      "Built an accessible, structured website covering diagnostic services, doorstep sample collection info, and medical laboratory technology training divisions.",
    techStack: ["React", "JavaScript", "Tailwind CSS", "HTML"],
    liveUrl: "https://aadhiriyaa.com/",
    githubUrl: null,
  },
  {
    id: "rumea-elara",
    name: "Rumea Jewellery E-commerce",
    domain: "rumea.vercel.app",
    category: "E-commerce Platform",
    filterGroup: "E-Commerce",
    role: "Full-Stack Developer",
    image: "/projects/rumea.jpg",
    shortDescription:
      "Full-featured fine jewellery e-commerce platform with JWT authentication, category collections, cart & wishlist workflows, and OTP password recovery.",
    details:
      "Built end-to-end with the MERN stack. Features secure user authentication with OTP-based password reset, dynamic catalog filtering, persistent cart and wishlist state, and inventory management.",
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    liveUrl: "https://rumea.vercel.app/",
    githubUrl: "https://github.com/rasha18-dev",
  },
  {
    id: "autoglide-global",
    name: "Autoglide Global",
    domain: "autoglideglobal.com",
    category: "Smart Automation Website",
    filterGroup: "Client & Business",
    role: "Frontend Developer",
    image: "/projects/autoglide-global.jpg",
    shortDescription:
      "Modern corporate and product showcase website for Autoglide, highlighting swing gate openers, Wi-Fi remotes, and smart automation solutions.",
    details:
      "Crafted with interactive product feature callouts, responsive layouts, product catalogs, and inquiry workflows.",
    techStack: ["React", "JavaScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://autoglideglobal.com/",
    githubUrl: "https://github.com/rasha18-dev",
  },
  {
    id: "vocon-arc-design",
    name: "Vocon Arc Design",
    domain: "vocon-arc-design.vercel.app",
    category: "Interior Design Website",
    filterGroup: "Design & Brand",
    role: "Frontend & UI Developer",
    image: "/projects/vocon.jpg",
    shortDescription:
      "An editorial architecture and interior design showcase highlighting spatial portfolios, studio aesthetics, and consultation pathways.",
    details:
      "Focused on spacious editorial typography, balanced visual hierarchy, smooth transitions, and mobile-first responsiveness tailored for an architecture and interior studio.",
    techStack: ["React", "Next.js", "Tailwind CSS", "Vercel"],
    liveUrl: "https://vocon-arc-design.vercel.app/",
    githubUrl: null,
  },
  {
    id: "emirates-karate",
    name: "Emirates Karate",
    domain: "emirateskarate.com",
    category: "Sports & Academy",
    filterGroup: "Client & Business",
    role: "Web Developer",
    image: "/projects/emirates.jpg",
    shortDescription:
      "Digital platform for Emirates Karate Centre & EK Sports Academy International, presenting martial arts programs, branches, and championship events.",
    details:
      "Built a clean, high-energy web experience showcasing Karate, Kickboxing, Kung Fu, and self-defense programs across multiple academy branches.",
    techStack: ["React", "JavaScript", "Tailwind CSS", "CSS"],
    liveUrl: "https://www.emirateskarate.com",
    githubUrl: null,
  },
  {
    id: "nezde",
    name: "Nezde Energy Planet",
    domain: "nezde.vercel.app",
    category: "Clean Energy Portal",
    filterGroup: "Client & Business",
    role: "Web Developer",
    image: "/projects/nezde.jpg",
    shortDescription:
      "Web portal for a renewable energy and rooftop solar provider, showcasing residential and commercial solar solutions and subsidy guidance.",
    details:
      "Designed a modern, conversion-focused interface for exploring rooftop solar installations, inverter/battery systems, and clean energy consultations.",
    techStack: ["React", "Next.js", "Tailwind CSS", "Vercel"],
    liveUrl: "https://nezde.vercel.app/",
    githubUrl: null,
  },
  {
    id: "regilice",
    name: "Regilice",
    domain: "regilice.com",
    category: "Company Registration & Legal",
    filterGroup: "Client & Business",
    role: "Full-Stack Developer",
    image: "/projects/regilice.jpg",
    shortDescription:
      "CA, CS & legal advisory platform for company incorporation, GST compliance, trademark protection, and CFO advisory services.",
    details:
      "Built a clean, conversion-focused business registration and compliance web platform featuring interactive service search, incorporation workflows, and consultation booking.",
    techStack: ["React.js", "Next.js", "Tailwind CSS", "Node.js"],
    liveUrl: "https://www.regilice.com/",
    githubUrl: null,
  },
  {
    id: "edvora-lms",
    name: "EDVORA LMS",
    domain: null,
    category: "LMS Platform",
    filterGroup: "Full-Stack",
    role: "Full-Stack Developer (Team Project)",
    image: "/projects/edvora.jpeg",
    shortDescription:
      "A collaborative Learning Management System supporting 1:1 mentor-student pairing, demo class bookings, and session scheduling.",
    details:
      "Designed to streamline personalized online learning. Includes dedicated student and mentor flows, demo class booking management, and structured 1:1 session scheduling.",
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    liveUrl: null,
    githubUrl: "https://github.com/rasha18-dev",
  },
  {
    id: "nestjs-shop",
    name: "NestJS E-commerce",
    domain: null,
    category: "E-commerce Platform",
    filterGroup: "E-Commerce",
    role: "Full-Stack Developer",
    image: "/projects/nestjs-shop.png",
    shortDescription:
      "A scalable e-commerce architecture powered by PostgreSQL and a React storefront, featuring structured authentication and custom cart management.",
    details:
      "Built with a relational PostgreSQL data model, modular backend API endpoints, secure authentication, and a responsive React shopping experience.",
    techStack: ["React", "PostgreSQL", "Node.js", "REST APIs", "Tailwind CSS"],
    liveUrl: null,
    githubUrl: "https://github.com/rasha18-dev",
  },
];

export const skillCategories = [
  {
    category: "Frontend",
    description: "Crafting responsive, accessible, and interactive user interfaces.",
    skills: [
      { name: "React.js", level: "Core" },
      { name: "Next.js", level: "Core" },
      { name: "Redux Toolkit", level: "Core" },
      { name: "JavaScript", level: "Core" },
      { name: "ES6+", level: "Core" },
      { name: "HTML5", level: "Core" },
      { name: "CSS3", level: "Core" },
      { name: "Tailwind CSS", level: "Core" },
      { name: "Responsive Web Design", level: "Core" },
      { name: "DOM Manipulation", level: "Core" },
    ],
  },
  {
    category: "Backend",
    description: "Building scalable APIs, authentication, payments, and server-side systems.",
    skills: [
      { name: "Node.js", level: "Core" },
      { name: "Express.js", level: "Core" },
      { name: "Nest.js", level: "Core" },
      { name: "RESTful APIs", level: "Core" },
      { name: "JWT Authentication", level: "Core" },
      { name: "Mongoose", level: "Core" },
      { name: "Nodemailer", level: "Integration" },
      { name: "Razorpay Payment Integration", level: "Integration" },
    ],
  },
  {
    category: "Database",
    description: "Modeling relational and document data for reliable persistence.",
    skills: [
      { name: "MongoDB", level: "Core" },
      { name: "PostgreSQL", level: "Core" },
      { name: "Supabase", level: "Core" },
    ],
  },
  {
    category: "Tools",
    description: "Version control, API testing, and modern deployment workflows.",
    skills: [
      { name: "Git", level: "Workflow" },
      { name: "GitHub", level: "Workflow" },
      { name: "VS Code", level: "Workflow" },
      { name: "Postman", level: "Workflow" },
      { name: "Vercel", level: "Deployment" },
    ],
  },
];
