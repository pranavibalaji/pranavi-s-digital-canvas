import { Award } from "lucide-react";

const certs = [
  { name: "Python for Data Science", issuer: "NPTEL" },
  { name: "Introduction to Machine Learning", issuer: "NPTEL" },
  { name: "AI & ML using Python", issuer: "NPTEL+" },
  { name: "Real-Time Operating Systems", issuer: "NPTEL" },
  { name: "English Language for Competitive Exams (Elite Silver)", issuer: "NPTEL" },
  { name: "Java Programming Fundamentals", issuer: "Infosys Springboard" },
  { name: "Excel (Beginner & Advanced)", issuer: "Infosys Springboard" },
];

const CertificationsSection = () => (
  <section id="certifications" className="py-20">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 gradient-text">Certifications</h2>
      <p className="text-muted-foreground text-center mb-12">Continuous learning</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {certs.map((cert) => (
          <div
            key={cert.name}
            className="bg-card border border-border rounded-xl p-5 card-glow flex items-start gap-3"
          >
            <Award className="text-primary flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="font-medium text-sm">{cert.name}</p>
              <p className="text-xs text-muted-foreground">{cert.issuer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CertificationsSection;
