import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "B.Sc – Computer Science (Data Science & Analytics)",
    school: "Manikam Ramaswami College of Arts and Science",
    period: "2024 – 2027",
    detail: "CGPA: 8.5/10",
  },
  {
    degree: "Higher Secondary School Certificate (ISC)",
    school: "VMJ Higher Secondary School, Madurai",
    period: "2024",
  },
];

const EducationSection = () => (
  <section id="education" className="py-20">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 gradient-text">Education</h2>
      <p className="text-muted-foreground text-center mb-12">Academic background</p>

      <div className="max-w-3xl mx-auto space-y-6">
        {education.map((edu) => (
          <div key={edu.degree} className="bg-card border border-border rounded-xl p-6 card-glow flex items-start gap-4">
            <div className="bg-secondary p-3 rounded-lg flex-shrink-0">
              <GraduationCap className="text-primary" size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">{edu.degree}</h3>
              <p className="text-muted-foreground">{edu.school}</p>
              <p className="text-sm font-mono text-primary mt-1">{edu.period}</p>
              {edu.detail && <p className="text-sm text-secondary-foreground/80 mt-1">{edu.detail}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default EducationSection;
