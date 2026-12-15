import { Award, BookOpen, Brain, Code2, Database, HeartHandshake, Home, Sparkles, Wrench, type LucideIcon } from "lucide-react";

/**
 * All portfolio content lives here. Replace every value marked "placeholder"
 * with verified details before sharing the site.
 */
export const profile = {
  name: "Vinodhini S",
  firstName: "Vinodhini",
  role: "Aspiring AI/ML Engineer",
  availability: "Open to internships & entry-level roles",
  // placeholder: replace with real links
  email: "your.email@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-profile",
  resumeHref: "/resume-outline.txt",
  resumeFileName: "Vinodhini-S-Resume.txt",
};

export const navItems = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Journey", id: "journey" },
  { label: "Contact", id: "contact" },
] as const;

export const focusAreas = [
  { icon: Brain, title: "Machine learning", text: "Building models that learn from data to make useful predictions." },
  { icon: Sparkles, title: "Applied AI", text: "Exploring how AI can solve everyday, real-world problems." },
  { icon: Database, title: "Data analysis", text: "Cleaning, exploring and visualising data to find clear answers." },
];

export type SkillGroup = { title: string; icon: LucideIcon; description: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  { title: "Languages", icon: Code2, description: "Core programming foundations", skills: ["Python", "SQL", "Java"] },
  {
    title: "ML & Data",
    icon: Brain,
    description: "Analysis, modelling and visualisation",
    skills: ["NumPy", "Pandas", "Scikit-learn", "Matplotlib"],
  },
  { title: "Tools & Apps", icon: Wrench, description: "Workflow, collaboration and demos", skills: ["Git", "GitHub", "Streamlit"] },
];

export type Project = {
  slug: string;
  number: string;
  name: string;
  category: string;
  summary: string;
  details: string[];
  tags: string[];
  icon: LucideIcon;
  placeholder?: boolean;
  // placeholder: add real repository / demo links
  codeUrl?: string;
  demoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "ai-career-assistant",
    number: "01",
    name: "AI Career Assistant",
    category: "Applied AI",
    summary: "An assistant for resume analysis, job matching and career guidance in one place.",
    details: [
      "Resume analysis to understand a candidate's strengths.",
      "Job matching that connects skills with suitable roles.",
      "Career guidance to help plan the next step.",
      "Placeholder: add your tech stack, approach and links.",
    ],
    tags: ["Resume analysis", "Job matching", "Career guidance"],
    icon: Sparkles,
  },
  {
    slug: "house-price-prediction",
    number: "02",
    name: "House Price Prediction",
    category: "Machine Learning",
    summary: "A machine learning model that estimates house prices from property details.",
    details: [
      "Placeholder: describe the dataset you used.",
      "Placeholder: explain your feature engineering and model choice.",
      "Placeholder: add verified evaluation results.",
    ],
    tags: ["Machine learning", "Prediction", "Data analysis"],
    icon: Home,
  },
  {
    slug: "next-project",
    number: "03",
    name: "Your Next Project",
    category: "Placeholder",
    summary: "Replace this card with another project you want recruiters to see.",
    details: ["Placeholder: add the project name, summary, tools and links."],
    tags: ["Add tools", "Add topic"],
    icon: Code2,
    placeholder: true,
  },
];

export const experience = [
  {
    company: "Maincrafts",
    role: "AI/ML Intern",
    type: "Internship",
    dates: "Dates to add", // placeholder
    points: [
      "Placeholder: add verified responsibilities from the internship.",
      "Placeholder: add the tools you used and outcomes you can share.",
    ],
  },
];

export const journey = [
  {
    icon: BookOpen,
    label: "Education",
    title: "Your degree & institution",
    meta: "Dates to add",
    text: "Placeholder: add your institution, program and dates.",
  },
  {
    icon: Award,
    label: "Certifications",
    title: "Learning milestones",
    meta: "Dates to add",
    text: "Placeholder: add certification names, issuers and completion dates.",
  },
  {
    icon: HeartHandshake,
    label: "Rotaract Leadership",
    title: "Leadership & community service",
    meta: "Role to add",
    text: "Placeholder: add your role, club and verified contributions.",
  },
];
