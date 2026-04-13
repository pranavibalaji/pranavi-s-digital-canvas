import { ExternalLink, Layers } from "lucide-react";

const projects = [
  {
    title: "Virtual Healthcare System",
    tag: "Full-Stack",
    description:
      "A comprehensive MERN stack application enabling patient-doctor interaction with registration/login, appointment scheduling, and secure data management.",
    tech: ["React", "Node.js", "MongoDB", "Express", "REST API"],
    highlights: ["Authentication & Validation", "Appointment Scheduling", "Secure Data Storage"],
  },
  {
    title: "College Attendance Management System",
    tag: "Frontend",
    description:
      "Responsive attendance management interface with role-based views for students, faculty, and administrators.",
    tech: ["HTML", "CSS", "JavaScript"],
    highlights: ["Role-Based Views", "Validation", "Dashboards", "Modular Design"],
  },
];

const ProjectsSection = () => (
  <section id="projects" className="py-20">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 gradient-text">Projects</h2>
      <p className="text-muted-foreground text-center mb-12">Things I've built</p>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {projects.map((project) => (
          <div key={project.title} className="bg-card border border-border rounded-xl p-6 card-glow flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <Layers className="text-primary" size={28} />
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-primary/10 text-primary">
                {project.tag}
              </span>
            </div>
            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
            <p className="text-muted-foreground text-sm mb-4 flex-1">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((t) => (
                <span key={t} className="text-xs font-mono px-2 py-1 rounded bg-secondary text-secondary-foreground">
                  {t}
                </span>
              ))}
            </div>
            <ul className="space-y-1">
              {project.highlights.map((h) => (
                <li key={h} className="text-sm text-secondary-foreground/70 flex items-center gap-2">
                  <span className="text-primary text-xs">▹</span> {h}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
