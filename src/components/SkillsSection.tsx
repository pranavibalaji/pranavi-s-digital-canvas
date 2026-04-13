import { Code2, Database, Globe, Settings, Terminal, Shield } from "lucide-react";

const skillGroups = [
  {
    icon: Globe,
    title: "Web Development",
    skills: ["HTML5", "CSS3", "Bootstrap", "MongoDB", "Express.js", "React.js", "Node.js"],
  },
  {
    icon: Terminal,
    title: "Programming Languages",
    skills: ["Java", "Python", "C", "JavaScript (ES6+)"],
  },
  {
    icon: Code2,
    title: "API Development",
    skills: ["RESTful APIs", "Postman", "Authentication", "Validation"],
  },
  {
    icon: Database,
    title: "Databases",
    skills: ["SQL", "MongoDB (Beginner)"],
  },
  {
    icon: Settings,
    title: "Tools & Platforms",
    skills: ["VS Code", "Git/GitHub", "Postman", "MongoDB Atlas"],
  },
  {
    icon: Shield,
    title: "Software Engineering",
    skills: ["Modularization", "Backend Optimization", "Role-Based Access Control"],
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
