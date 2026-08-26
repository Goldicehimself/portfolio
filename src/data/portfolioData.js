export const projects = [
  {
    id: 3,
    name: "DUAL CORE HQ",
    category: "Product & Talent Studio Platform",
    period: "2026",
    role: "Frontend & Backend Developer",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Supabase",
      "PostgreSQL",
      "Brevo",
      "SEO",
    ],
    features: [
      "Responsive multi-page frontend",
      "Admin dashboard",
      "Automated email communication",
      "Technical SEO and domain configuration",
    ],
    overview:
      "DUAL CORE HQ is a production platform that helps founders and teams shape and build digital products while connecting talented people with opportunities to contribute and grow.",
    problem:
      "The studio needed one credible digital platform to explain its services, attract project enquiries, support talent and opportunity applications, and manage incoming activity behind the scenes.",
    solution:
      "Built the responsive frontend in Next.js and TypeScript, developed Node.js and Express.js backend workflows with Supabase and PostgreSQL, created the administration dashboard, and integrated Brevo for reliable application and enquiry email communication.",
    impact:
      "Delivered and launched a polished public platform that supports DUAL CORE HQ's service, talent, venture, and opportunity funnels, with production domain routing and search-ready metadata across the experience.",
    challenges:
      "The work combined a content-rich public experience with operational workflows. I connected application data to an admin interface, coordinated transactional email delivery and routing, and configured canonical, Open Graph, Twitter, robots, domain, and indexing details for a consistent launch.",
    featured: true,
    liveUrl: "https://www.dualcorehq.com/",
    image: "/dualcore/hero-team.jpg",
    screenshots: ["/dualcore/hero-team.jpg"],
  },
  {
    id: 1,
    name: "FacilityPro",
    category: "Multi-Tenant Facility Management SaaS",
    period: "2026",
    role: "Full-Stack Developer",
    stack: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "MongoDB",
      "Prisma",
      "Redis",
      "Cloudinary",
    ],
    features: [
      "Asset tracking",
      "Work order management",
      "Vendor management",
      "Role-based access control",
    ],
    overview:
      "FacilityPro is a multi-tenant facility management SaaS platform for managing assets, vendors, maintenance work orders, users, and organization-specific facility operations.",
    problem:
      "Facility teams need a secure way to manage maintenance operations, asset records, service providers, and role-specific workflows across different organizations.",
    solution:
      "Designed and developed a full-stack SaaS application with REST APIs, authentication, role-based access control, work order creation and assignment, vendor records, asset tracking, and cloud media storage.",
    impact:
      "Deployed the production frontend on Vercel and backend infrastructure on Render, demonstrating practical full-stack development, SaaS architecture, and deployment experience.",
    challenges:
      "The main challenge was structuring multi-tenant access and role-based workflows so administrators, managers, and technicians could work with the right facility data securely.",
    featured: true,
    liveUrl: "https://facilitypro-eight.vercel.app/",
    githubUrl: "https://github.com/Goldicehimself/facilitypro.git",
    image: "/facility-management/DASHBOARD.png",
    videoUrl: "https://youtu.be/Gu2qsG5KA4k",
    screenshots: [
      "/facility-management/LANDING PAGE.png",
      "/facility-management/DASHBOARD.png",
      "/facility-management/assetpage.png",
      "/facility-management/assetpage1.png",
      "/facility-management/workorder.png",
    ],
  },
  {
    id: 2,
    name: "DataWatch NG",
    category: "Telecom Data Monitoring Platform",
    period: "2026",
    role: "Full-Stack Developer",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "React Query",
      "Zustand",
      "Axios",
      "Twilio/Sendchamp OTP",
    ],
    features: [
      "Mobile data usage analytics",
      "Fraud alert detection",
      "OTP and PIN authentication",
      "WhatsApp assistant support",
    ],
    overview:
      "DataWatch NG is a deployed full-stack telecom monitoring app that helps Nigerian users track mobile data usage, detect hidden subscriptions, receive fraud alerts, and get AI-style support through web and WhatsApp channels.",
    problem:
      "Nigerian mobile users need clearer visibility into data usage, hidden subscriptions, suspicious charges, and unusual background activity across their mobile plans.",
    solution:
      "Built a full-stack monitoring platform with phone-number authentication, Nigerian network detection, OTP verification, PIN login, signed sessions, usage analytics, fraud detection, assistant chat, settings, demo mode, and WhatsApp webhook support.",
    impact:
      "Deployed a mobile-first product that combines data usage dashboards, subscription spend tracking, fraud timelines, contextual alerts, and AI-style assistance in English and Pidgin.",
    challenges:
      "The main challenge was modeling realistic telecom usage behavior and alert logic while keeping authentication, fraud analysis, assistant responses, and persistent frontend state simple for mobile users.",
    featured: true,
    liveUrl: "https://datawatch-ng.vercel.app/",
    image: "/datawatch-ng/datawatchdb.png",
    screenshots: [
      "/datawatch-ng/datawatch-ng.vercel.app_dashboard.png",
      "/datawatch-ng/datawatchdb.png",
    ],
  },
];

export const caseStudyProjectId = 1;

export const skillsByCategory = [
  {
    title: "Frontend",
    label: "UI engineering",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive UI Design",
    ],
  },
  {
    title: "Backend",
    label: "APIs and services",
    skills: [
      "Node.js",
      "Express.js",
      "REST API Development",
      "Authentication",
      "Authorization",
      "API Security",
      "Webhook Integration",
      "OTP Verification",
      "Brevo Email Integration",
    ],
  },
  {
    title: "Database",
    label: "Data modeling",
    skills: [
      "PostgreSQL",
      "Supabase",
      "MongoDB",
      "Redis",
      "Prisma ORM",
      "Mongoose",
    ],
  },
  {
    title: "Cloud & Deployment",
    label: "Production workflow",
    skills: [
      "Vercel",
      "Render",
      "Cloudinary",
      "Domain & DNS Configuration",
      "Email Routing",
      "Technical SEO",
      "Environment Variables",
    ],
  },
  {
    title: "Tools",
    label: "Delivery workflow",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Figma",
      "diagrams.net",
      "Axios",
    ],
  },
  {
    title: "Architecture",
    label: "System concepts",
    skills: [
      "Multi-Tenant SaaS",
      "RBAC",
      "React Query",
      "Zustand",
      "API Validation",
      "Scalable APIs",
      "System Design",
      "WhatsApp Messaging",
    ],
  },
];

export const experienceItems = [
  {
    title: "Frontend & Backend Developer",
    company: "IT Skill Center - Lagos, Nigeria",
    period: "2025",
    points: [
      "Built responsive interfaces with React.js, HTML5, CSS3, interactive dashboards, and UI components following practical UI/UX patterns.",
      "Built REST APIs with Node.js and Express.js, managed PostgreSQL, MongoDB, and Redis data stores, and implemented authentication, role-based access control, and secure endpoints.",
      "Integrated Cloudinary for media storage and deployed full-stack work across Vercel and Render.",
    ],
  },
  {
    title: "FacilityPro Development",
    company: "Multi-Tenant SaaS Project",
    period: "2026",
    points: [
      "Developed FacilityPro, a deployed facility management SaaS with asset tracking, work order workflows, vendor management, authentication, and media uploads.",
      "Gained practical experience in full-stack development, deployment, API security, and SaaS architecture.",
    ],
  },
  {
    title: "Software Development Training",
    company: "IT Skill Center",
    period: "Completed",
    points: [
      "Focused on full-stack web development, JavaScript programming, and web application development.",
      "Continuing to deepen knowledge in advanced system design, distributed systems, and microservices architecture.",
    ],
  },
];

export const serviceItems = [
  {
    title: "Frontend Development",
    description:
      "Building responsive React interfaces with reusable components, clear layouts, and Tailwind CSS styling.",
    icon: "FE",
  },
  {
    title: "Backend API Development",
    description:
      "Creating Node.js and Express APIs for authentication, authorization, CRUD workflows, file uploads, and secure application data.",
    icon: "BE",
  },
  {
    title: "Database Integration",
    description:
      "Working with PostgreSQL, MongoDB, Redis, Prisma, and Mongoose to support real application workflows.",
    icon: "DB",
  },
  {
    title: "Full-Stack Integration",
    description:
      "Connecting frontend screens to backend services with practical API flows, loading states, and error handling.",
    icon: "FS",
  },
  {
    title: "Deployment Workflow",
    description:
      "Deploying frontend and backend projects with Vercel, Render, Cloudinary, environment variables, and production configuration.",
    icon: "DP",
  },
  {
    title: "Team Readiness",
    description:
      "Ready to support internship tasks across bug fixing, feature implementation, documentation, and learning from code reviews.",
    icon: "TR",
  },
];
