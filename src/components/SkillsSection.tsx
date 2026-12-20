import { Bot, Code2, Database, Globe, Handshake, LineChart, Settings, Terminal, Wrench } from "lucide-react";

const skillGroups = [
  {
    icon: Globe,
    title: "Frontend",
    skills: ["React.js", "HTML5", "CSS3", "Bootstrap", "Responsive Web Design"],
  },
  {
    icon: Terminal,
    title: "Languages",
    skills: ["JavaScript (ES6+)", "Python", "Java", "C"],
  },
  {
    icon: Code2,
    title: "Backend & APIs",
    skills: ["Node.js", "Express.js", "FastAPI", "RESTful APIs", "JWT Authentication", "RBAC"],
  },
  {
    icon: Database,
    title: "Databases",
    skills: ["MongoDB", "MongoDB Atlas", "SQL", "Redis", "ChromaDB"],
  },
  {
    icon: Bot,
    title: "AI Integration",
    skills: ["Gemini API", "LangGraph"],
  },
  {
    icon: LineChart,
    title: "Data Visualization",
    skills: ["Tableau"],
  },
  {
    icon: Wrench,
    title: "Developer Tools",
    skills: ["Git", "GitHub", "Postman", "Visual Studio Code"],
  },
  {
    icon: Settings,
    title: "Core Concepts",
    skills: ["CRUD Operations", "Modularization", "Backend Optimization"],
  },
  {
    icon: Handshake,
    title: "Professional & Customer Skills",
    skills: [
      "Verbal & Written Communication",
      "Client Interaction & Customer Support",
      "Analytical Thinking & Problem-Solving",
      "Teamwork & Collaboration",
      "Adaptability & Quick Learning",
      "Time Management & Task Prioritization",
      "Professional Etiquette",
    ],
  },
];

const SkillsSection = () => (
  <section id="skills" className="py-20">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 gradient-text">Skills</h2>
      <p className="text-muted-foreground text-center mb-12">Technologies I work with</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="bg-card border border-border rounded-xl p-6 card-glow"
          >
            <group.icon className="text-primary mb-3" size={28} />
            <h3 className="font-semibold text-lg mb-3">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-mono px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
