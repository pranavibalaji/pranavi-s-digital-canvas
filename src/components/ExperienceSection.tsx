import { Briefcase } from "lucide-react";

const ExperienceSection = () => (
  <section id="experience" className="py-20">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 gradient-text">Experience</h2>
      <p className="text-muted-foreground text-center mb-12">Professional journey</p>

      <div className="max-w-3xl mx-auto">
        <div className="bg-card border border-border rounded-xl p-8 card-glow relative">
          <div className="absolute -top-4 left-8 bg-primary text-primary-foreground p-2 rounded-lg">
            <Briefcase size={20} />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 mt-2">
            <h3 className="text-xl font-semibold">MERN Stack Developer Intern</h3>
            <span className="text-sm font-mono text-primary">Nov 2025 – Dec 2025</span>
          </div>
          <p className="text-muted-foreground font-medium mb-4">Hitasoft Technologies – Madurai, India</p>
          <ul className="space-y-2 text-secondary-foreground/80">
            {[
              "Developed full-stack web applications using MongoDB, Express.js, React.js, and Node.js",
              "Built and integrated RESTful APIs for seamless frontend-backend communication",
              "Optimized MongoDB queries and schema designs for improved performance",
              "Created responsive, user-friendly interfaces using React and Bootstrap",
              "Performed debugging, testing, and performance optimization across the stack",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-primary mt-1.5 text-xs">▹</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default ExperienceSection;
