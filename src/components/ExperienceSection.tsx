import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Full Stack Developer Intern (AI Integration)",
    company: "V7Lancers Technopark Pvt. Ltd., Madurai",
    period: "May-June 2026",
    responsibilities: [
      "Built an AI Question Generator module on the MERN stack that generates questions from a topic or an uploaded document.",
      "Integrated the Gemini API to produce contextual questions from user topics and document content.",
      "Developed RESTful APIs with secure file uploads and document processing to support backend workflows.",
      "Designed responsive React.js and Bootstrap interfaces for the question-generation workflow.",
      "Debugged, tested and optimized application performance while extending existing features.",
    ],
  },
  {
    title: "MERN Stack Developer Intern",
    company: "Hitasoft Technologies, Madurai",
    period: "November-December 2025",
    responsibilities: [
      "Developed full-stack web applications with MongoDB, Express.js, React.js and Node.js, using a responsive Bootstrap UI.",
      "Implemented RESTful APIs in Node.js and Express.js for client-server communication and CRUD operations.",
      "Managed application data in MongoDB with optimized storage and retrieval.",
      "Debugged and tested application features to improve stability and performance.",
    ],
  },
  {
    title: "Product Marketing Intern",
    company: "S.V.S Foods, Madurai",
    period: "May 2025",
    responsibilities: [
      "Created an advertisement for an S.V.S food product that won a prize during the internship.",
      "Researched competitors and market trends to identify new opportunities.",
      "Prepared website content and promotional emails, communicating product benefits through creative marketing.",
    ],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="py-20">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 gradient-text">Experience</h2>
      <p className="text-muted-foreground text-center mb-12">Professional journey</p>

      <div className="max-w-3xl mx-auto space-y-8">
        {experiences.map((experience) => (
          <article key={experience.title} className="bg-card border border-border rounded-xl p-6 sm:p-8 card-glow relative">
            <div className="absolute -top-4 left-6 sm:left-8 bg-primary text-primary-foreground p-2 rounded-lg">
              <Briefcase size={20} />
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-4 mt-2">
              <h3 className="text-xl font-semibold">{experience.title}</h3>
              <span className="text-sm font-mono text-primary whitespace-nowrap">{experience.period}</span>
            </div>
            <p className="text-muted-foreground font-medium mb-4">{experience.company}</p>
            <ul className="space-y-2 text-secondary-foreground/80">
              {experience.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 text-xs">▹</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
