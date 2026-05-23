// ─── CTO Profile ────────────────────────────────────────────────────────────

export const cto = {
  name: "Bikram Adhikari",
  initials: "BK",
  title: "Chief Technology Officer",
  company: "Archphaze",
  tagline: "Building scalable tech for the future",
  bio: "Engineering leader with a track record of scaling platforms, building high-performance teams, and delivering measurable business impact across fintech, SaaS, and enterprise.",
  email: "bikram@archphaze.com",
  linkedin: "https://www.linkedin.com/in/bikram-adhikari-61716b240/",
  github: "https://github.com/bikramkarki",
  availableFor: [
    "Advisory roles",
    "Board positions",
    "Technical due diligence",
  ],
};

// HeroSectionData

export const skillTags = ["Web Development", "PaaS", "SaaS", "Cloud", "DevOps"];

export const heroStats = [
  { label: "Services Live", value: "1+", sub: "Active service lines" },
  { label: "Projects Delivered", value: "10+", sub: "Across all verticals" },
  { label: "Uptime SLA", value: "99.9%", sub: "Platform availability" },
  { label: "Active Clients", value: "3+", sub: "And growing" },
];

export const deliveryMetrics = [
  { label: "Uptime", value: "99.9%", percent: 100 },
  { label: "Deploy freq", value: "↑ 87%", percent: 87 },
  { label: "DORA score", value: "Elite", percent: 95 },
  { label: "Test coverage", value: "84%", percent: 84 },
];

// ─── Tech Stack ──────────────────────────────────────────────────────────────

export const techStack = [
  {
    category: "Leadership & Strategy",
    items: [
      "Technology Strategy",
      "Engineering Management",
      "Digital Transformation",
      "Technical Roadmapping",
      "OKRs",
    ],
  },
  {
    category: "Cloud & Infrastructure",
    items: ["Cloudflare", "Kubernetes", "Docker", "Terraform", "Nginx"],
  },
  {
    category: "Architecture & Backend",
    items: [
      "Microservices",
      "Distributed Systems",
      "Event-Driven",
      "API Platforms",
      "Multi-tenant SaaS",
      "Node.js",
      "Python",
    ],
    highlight: true, // To match that red border in the image
  },
  {
    category: "Frontend & Product",
    items: [
      "React / Next.js",
      "TypeScript",
      "GraphQL",
      "REST APIs",
      "Web Performance",
    ],
  },
  {
    category: "Engineering Excellence",
    items: [
      "CI/CD",
      "DORA Metrics",
      "DevOps",
      "Platform Engineering",
      "Test Automation",
      "GitHub Actions",
    ],
  },
  {
    category: "Security & Reliability",
    items: [
      "SSL / TLS",
      "Firewall Auditing",
      "Zero Downtime Deploy",
      "DDoS Protection",
      "Postfix / Dovecot",
      "Redis",
      "PostgreSQL",
    ],
  },
];
// ─── About / Executive Stats ─────────────────────────────────────────────────

export const executiveStats = [
  {
    id: "01 / ARCHITECTURE",
    title: "Platform Architecture",
    body: "Designing scalable SaaS architecture with multi-tenant separation and modular service structures focused on high-availability.",
  },
  {
    id: "02 / PIPELINE",
    title: "Engineering Workflow",
    body: "Building automated CI/CD pipelines with Git-based workflows and containerized environments to increase deployment velocity.",
  },
  {
    id: "03 / INFRA",
    title: "Infrastructure Design",
    body: "Cloud-native patterns including autoscaling, load balancing, and stateless services for global technical infrastructure.",
  },
  {
    id: "04 / STRATEGY",
    title: "Engineering Focus",
    body: "Developing foundational engineering systems, team scaling practices, and technical roadmapping for product excellence.",
  },
];

// ─── Initiatives ─────────────────────────────────────────────────────────────

export const initiatives = [
  {
    tag: "PLATFORM",
    title: "Unified Client Portal (SaaS)",
    description:
      "Centralised dashboard for clients to manage hosting, email, billing, and support tickets across all service lines from a single authenticated interface.",
    target: "Q3 2025",
    targetLabel: "TARGET LAUNCH",
    status: "In dev",
    statusColor: "text-brand", // Using your brand red
  },

  {
    tag: "AI / PRODUCT",
    title: "AI-Assisted Website Builder",
    description:
      "No-code / low-code platform enabling SMEs to build, host, and maintain professional sites with AI-guided design intelligence — fully integrated with our hosting stack.",
    target: "2026",
    targetLabel: "TARGET YEAR",
    status: "Planned",
    statusColor: "text-zinc-600",
  },
  {
    tag: "DEVELOPER TOOLS",
    title: "Developer PaaS Platform",
    description:
      "One-click deploy infrastructure for startups and dev teams — Git push deploys, managed database provisioning, live monitoring dashboards, and autoscaling out of the box.",
    target: "Beta",
    targetSub: "Q4 2025",
    status: "In dev",
    statusColor: "text-brand",
  },
  {
    tag: "GROWTH",
    title: "SaaS Marketplace",
    description:
      "A curated marketplace of vetted third-party and in-house SaaS tools — subscription-managed, white-labelled, and bundled with our hosting and support ecosystem.",
    target: "2027",
    targetLabel: "TARGET YEAR",
    status: "Planned",
    statusColor: "text-zinc-600",
  },
];

// RoadmapData

export const roadmapPhases = [
  {
    phase: "PHASE 1",
    year: "2024",
    title: "Foundation",
    items: [
      "Web & hosting live",
      "Email suite launched",
      "Core team hired",
      "First 3 clients",
    ],
    status: "completed",
  },
  {
    phase: "PHASE 2",
    year: "2025 ← NOW",
    title: "Platform Build",
    items: [
      "Client portal MVP",
      "PaaS beta release",
      "SaaS onboarding",
      "Team scaling",
    ],
    status: "current",
  },
  {
    phase: "PHASE 3",
    year: "2026",
    title: "Scale & AI",
    items: ["AI website builder", "Partner programme", "3+ clients"],
    status: "upcoming",
  },
  {
    phase: "PHASE 4",
    year: "2027+",
    title: "Ecosystem",
    items: ["SaaS marketplace", "Enterprise contracts", "IPO-ready platform"],
    status: "upcoming",
  },
];

// service data

export const services = [
  {
    title: "Web Development",
    description:
      "Custom web applications, corporate sites, and e-commerce platforms built for speed, SEO, and long-term maintainability.",
    icon: "🌐",
    status: "LIVE",
    statusColor: "text-brand bg-brand/10",
  },
  {
    title: "Platform as a Service",
    description:
      "Managed cloud environments, CI/CD pipelines, containerised workloads, and developer tooling — abstracted for speed.",
    icon: "☁️",
    status: "IN DEVELOPMENT",
    statusColor: "text-zinc-400 bg-zinc-500/10",
  },
  {
    title: "SaaS Products",
    description:
      "Off-the-shelf and customisable software for business ops, billing, CRM, analytics, and team collaboration.",
    icon: "📦",
    status: "IN DEVELOPMENT",
    statusColor: "text-zinc-400 bg-zinc-500/10",
  },
  {
    title: "Hosting & Infrastructure",
    description:
      "Shared, VPS, and dedicated server hosting backed by 99.9% uptime SLAs, DDoS protection, and automated failover.",
    icon: "🖥️",
    status: "LIVE",
    statusColor: "text-brand bg-brand/10",
  },
  {
    title: "Business Email Services",
    description:
      "Custom-domain email hosting with enterprise spam filtering, anti-phishing protection, and shared mailboxes.",
    icon: "📩",
    status: "LIVE",
    statusColor: "text-brand bg-brand/10",
  },
  {
    title: "Security & Compliance",
    description:
      "SSL management, firewall auditing, penetration testing readiness, and compliance advisory for data-sensitive organisations.",
    icon: "🔐",
    status: "PLANNED",
    statusColor: "text-zinc-500 bg-zinc-500/10",
  },
];
