import { Download, Github, Linkedin, Mail } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

const HeroSection = () => (
  <section id="about" className="min-h-screen flex items-center pt-20 pb-16">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
        {/* Photo */}
        <div className="flex-shrink-0 animate-fade-in">
          <div className="relative group">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary to-accent opacity-50 blur-md group-hover:opacity-80 transition-opacity duration-500" />
            <img
              src={profilePhoto}
              alt="Pranavi NKB"
              width={280}
              height={280}
              className="relative w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full object-cover border-2 border-primary/50"
            />
          </div>
        </div>

        {/* Text */}
        <div className="text-center md:text-left animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <p className="font-mono text-primary text-sm mb-2">Hello, I'm</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-3 gradient-text">
            Pranavi NKB
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-xl">
            Computer Science Student &amp; Aspiring Software Developer
          </p>
          <p className="text-secondary-foreground/80 leading-relaxed max-w-xl mb-8">
            Focused Computer Science student with strong foundations in Java, Python, C, and SQL. Developed secure applications using HTML, CSS, JavaScript, and modern frameworks. Experienced in API development, authentication, and database integration with tools such as Git, Postman, and MongoDB Atlas.
          </p>

          <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start">
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Download size={18} /> Download Resume
            </a>
            <a href="https://github.com/pranavibalaji" target="_blank" rel="noreferrer" className="p-3 rounded-lg border border-border hover:border-primary/50 hover:text-primary transition-all duration-200">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/in/pranavi-nkb" target="_blank" rel="noreferrer" className="p-3 rounded-lg border border-border hover:border-primary/50 hover:text-primary transition-all duration-200">
              <Linkedin size={20} />
            </a>
            <a href="mailto:pranavibalaji656@gmail.com" className="p-3 rounded-lg border border-border hover:border-primary/50 hover:text-primary transition-all duration-200">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
