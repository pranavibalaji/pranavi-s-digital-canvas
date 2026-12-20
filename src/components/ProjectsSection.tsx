import { BrainCircuit, ExternalLink, Github, ShieldCheck, Trophy, type LucideIcon } from "lucide-react";

interface Project {
  title: string;
  tag: string;
  description: string;
  tech: string[];
  highlights: string[];
  icon: LucideIcon;
  githubUrl?: string;
}

const projects: Project[] = [
  {
    title: "AI-Powered Intelligent Assessment & Question Generation Platform",
    tag: "MERN + AI",
    description:
      "An intelligent assessment platform that creates configurable questions from user topics and content.",
    tech: ["MERN Stack", "Gemini API", "MongoDB", "React.js", "Node.js", "Express.js", "JWT"],
    highlights: [
      "Implemented generation of five question types: MCQ, True/False, Fill-in-the-Blank, Matching and Ordering.",
      "Added Bloom's Taxonomy levels, difficulty tiers, time limits and custom instructions to shape each assessment.",
      "Secured REST endpoints with JWT authentication and RBAC, separating user and admin workflows.",
    ],
    icon: BrainCircuit,
  },
  {
    title: "DevOps Copilot - AI Incident Response Agent",
    tag: "AI + DevOps",
    description:
      "An AI-assisted incident response workflow that supports engineers from alert processing through verified remediation.",
    tech: ["Python", "LangGraph", "FastAPI", "Redis", "ChromaDB", "React (Vite)"],
    highlights: [
      "Orchestrated a LangGraph agent workflow that automates alert processing and evidence collection.",
      "Implemented ChromaDB-backed retrieval of past incidents, runbook matching and root-cause analysis.",
      "Enforced a human-in-the-loop checkpoint: remediation executes only after engineer approval, followed by simulated rollback and verification stages.",
      "Developed a React (Vite) dashboard on FastAPI endpoints for engineers to approve or reject remediation actions.",
    ],
    icon: ShieldCheck,
  },
  {
    title: "QuizSync – Real-Time Interactive Quiz & Leaderboard System",
    tag: "MERN + Socket.IO",
    description:
      "QuizSync is a MERN-stack real-time quiz application that allows administrators to create and manage interactive quiz sessions while participants join through unique links or QR codes.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
    highlights: [
      "Admin dashboard for creating and managing quiz sessions.",
      "QR code and unique link-based participant access.",
      "Timed questions with automatic question progression.",
      "Real-time quiz synchronization using Socket.IO.",
      "Live leaderboard and participant rankings.",
      "Sound feedback for correct and incorrect answers.",
      "Animated winner announcement.",
      "Previous quiz history.",
    ],
    icon: Trophy,
    githubUrl: "https://github.com/pranavibalaji/quiz_project",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="py-20">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 gradient-text">Projects</h2>
      <p className="text-muted-foreground text-center mb-12">Things I've built</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {projects.map((project) => (
          <div key={project.title} className="bg-card border border-border rounded-xl p-6 card-glow flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <project.icon className="text-primary" size={28} />
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-primary/10 text-primary">
                {project.tag}
              </span>
            </div>
            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
            <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((t) => (
                <span key={t} className="text-xs font-mono px-2 py-1 rounded bg-secondary text-secondary-foreground">
                  {t}
                </span>
              ))}
            </div>
            <ul className="space-y-1.5 flex-1">
              {project.highlights.map((h) => (
                <li key={h} className="text-sm text-secondary-foreground/70 flex items-start gap-2">
                  <span className="text-primary text-xs mt-1 shrink-0">▹</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            {project.githubUrl && (
              <div className="mt-5 pt-4 border-t border-border">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  <Github size={16} />
                  <span>View on GitHub</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
