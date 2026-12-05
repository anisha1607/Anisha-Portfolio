const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const asset = (path: string) => `${base}${path}`;

export const site = {
  name: "Anisha Gupta",
  role: "Data Scientist",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://anisha1607.github.io",
  tagline: "I make data and AI tell the truth.",
  description:
    "Anisha Gupta is a data scientist who builds and evaluates LLM systems. Previously Amazon and Shell. MS in Data Science at Columbia.",
  intro:
    "Hi, I'm Anisha, a data scientist. I build models, experiments and LLM systems, and then I measure whether they actually work. Most recently at Amazon and Shell, and finishing my MS in Data Science at Columbia this December.",
  email: "ag5213@columbia.edu",
  linkedin: "https://www.linkedin.com/in/anisha-gupta01",
  github: "https://github.com/anisha1607",
  location: "New York, NY",
  resume: asset("/Anisha_Gupta_Resume.pdf"),
  photo: asset("/anisha.png"),
  openTo: "Open to Data Scientist, ML Engineer and AI Engineer roles in the US",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/experience/", label: "Experience" },
  { href: "/projects/", label: "Projects" },
  { href: "/about/", label: "About" },
  { href: "/ask/", label: "Ask" },
];

export const education = [
  {
    school: "Columbia University",
    place: "New York, NY",
    degree: "Master of Science in Data Science",
    gpa: "4.08 / 4.0",
    period: "Aug 2025 to Dec 2026",
    coursework: [
      "NLP",
      "Agentic AI for Analytics",
      "High-Performance Machine Learning",
      "Statistical Inference",
      "AI Product Strategy",
    ],
  },
  {
    school: "Vellore Institute of Technology",
    place: "Vellore, India",
    degree: "Bachelor of Technology in Computer Science and Engineering (Data Science)",
    gpa: "9.47 / 10",
    period: "Jul 2019 to May 2023",
    coursework: [
      "Data Structures and Algorithms",
      "Big Data Analytics",
      "Business Intelligence",
      "Database Management",
      "Artificial Intelligence",
    ],
  },
];

export const achievements: { badge: string; title: string; note: string; detail?: string[] }[] = [
  {
    badge: "Runner-Up",
    title: "CASE 2026",
    note: "A consulting-focused case competition hosted by the Columbia University Data Science Institute.",
    detail: [
      "Developed an AI adoption strategy for a B2C retail company: problem diagnosis, solution architecture, business model and go-to-market plan.",
      "Quantified the business impact through revenue uplift, cost optimization and operational efficiency improvements.",
      "Delivered a comprehensive implementation roadmap with measurable revenue and efficiency gains.",
    ],
  },
  {
    badge: "Winner",
    title: "Shell MCDS Hackathon 2025",
    note: "Built an efficient LLM-based structured data querying and analytics solution.",
  },
  {
    badge: "Award",
    title: "Shell Special Recognition Award",
    note: "For contributing to the Powering Progress strategy with an AI-driven emergency response system.",
  },
  {
    badge: "Scholarship",
    title: "Merit Scholarship",
    note: "Awarded for outstanding performance, ranking among the top 10 students in the undergraduate cohort.",
  },
];

export type Role = "ds" | "mle" | "aie";

export const roles: { id: Role; label: string; blurb: string }[] = [
  {
    id: "ds",
    label: "Data Scientist",
    blurb: "Experimentation, inference, explainability and turning messy data into decisions.",
  },
  {
    id: "mle",
    label: "ML Engineer",
    blurb: "Pipelines, monitoring, model compression and shipping ML to production.",
  },
  {
    id: "aie",
    label: "AI Engineer",
    blurb: "Agents, RAG, LLM evaluation, memory and tool use.",
  },
];

export const skills: { group: string; items: { name: string; roles: Role[] }[] }[] = [
  {
    group: "Languages and Tools",
    items: [
      { name: "Python", roles: ["ds", "mle", "aie"] },
      { name: "SQL", roles: ["ds", "mle", "aie"] },
      { name: "R", roles: ["ds"] },
      { name: "Java", roles: ["mle"] },
      { name: "C++", roles: ["mle"] },
      { name: "AWS", roles: ["mle", "aie"] },
      { name: "Azure ML", roles: ["mle", "aie"] },
      { name: "Spark", roles: ["ds", "mle"] },
      { name: "Databricks", roles: ["ds", "mle"] },
      { name: "TensorFlow", roles: ["mle"] },
      { name: "PyTorch", roles: ["mle"] },
      { name: "Git/GitHub", roles: ["mle", "aie"] },
      { name: "Power BI", roles: ["ds"] },
    ],
  },
  {
    group: "ML Concepts",
    items: [
      { name: "Regression", roles: ["ds"] },
      { name: "Classification", roles: ["ds", "mle"] },
      { name: "Clustering", roles: ["ds"] },
      { name: "NLP", roles: ["ds", "mle", "aie"] },
      { name: "LLMs", roles: ["mle", "aie"] },
      { name: "RAG", roles: ["aie"] },
      { name: "MLOps", roles: ["mle"] },
      { name: "Prompt Engineering", roles: ["aie"] },
      { name: "Business Analytics", roles: ["ds"] },
    ],
  },
  {
    group: "Data and Experimentation",
    items: [
      { name: "A/B Testing", roles: ["ds"] },
      { name: "Hypothesis Testing", roles: ["ds"] },
      { name: "Causal Inference", roles: ["ds"] },
      { name: "Experimental Design", roles: ["ds"] },
      { name: "Explainable AI", roles: ["ds", "mle"] },
    ],
  },
];
