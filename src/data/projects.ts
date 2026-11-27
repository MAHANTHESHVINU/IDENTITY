export type ProjectVisual = "crop" | "finance" | "nexus-notify" | "nexus-comply";

export interface Project {
  id: number;
  number: string;
  visual: ProjectVisual;
  category: string;
  title: string;
  description: string;
  technologies: string[];
  demo?: string;
  demoLabel?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    number: "01",
    visual: "crop",
    category: "MACHINE LEARNING · DATA",
    title: "CropSight",
    description:
      "An agricultural analytics concept that combines field data and machine learning to estimate crop yield and make growing decisions easier to understand.",
    technologies: ["Python", "Machine Learning", "Data Visualization"],
    demo: "https://astrava-sooty.vercel.app",
    demoLabel: "Live demo",
    github: "https://github.com/MAHANTHESHVINU/astrava",
  },
  {
    id: 2,
    number: "02",
    visual: "finance",
    category: "SOFTWARE · AUTOMATION",
    title: "Ledgerly",
    description:
      "A finance reconciliation dashboard designed to match transactions, highlight exceptions, and turn repetitive review work into a faster workflow.",
    technologies: ["JavaScript", "Automation", "Dashboard"],
    demo: "https://ai-finance-controller-lyart.vercel.app",
    demoLabel: "Live demo",
    github: "https://github.com/MAHANTHESHVINU/ai-finance-controller",
  },
  {
    id: 3,
    number: "03",
    visual: "nexus-notify",
    category: "AI · NOTIFICATION INTELLIGENCE",
    title: "NexusNotify",
    description:
      "An AI-powered notification dashboard that classifies messages, prioritizes important alerts, flags suspicious content, and explains its decisions.",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "Machine Learning"],
    demo: "https://nexus-notify-delta.vercel.app/",
    demoLabel: "Live demo",
    github: "https://github.com/MAHANTHESHVINU/NexusNotify",
  },
  {
    id: 4,
    number: "04",
    visual: "nexus-comply",
    category: "AI · VIDEO COMPLIANCE",
    title: "NEXUS COMPLY",
    description:
      "An evidence-grounded video compliance auditor that connects speech and on-screen text to policy findings. The live preview shows the frontend; full audits require the backend and Azure services.",
    technologies: ["React", "FastAPI", "LangGraph", "Azure AI", "Video OCR"],
    demo: "https://mahantheshvinu.github.io/UNI-MAIN-PROJECT-V2/",
    demoLabel: "Frontend preview",
    github: "https://github.com/MAHANTHESHVINU/UNI-MAIN-PROJECT-V2",
  },
];
