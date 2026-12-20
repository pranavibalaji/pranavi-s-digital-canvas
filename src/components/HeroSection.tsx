import { Download, Github, Linkedin, Mail } from "lucide-react";
import profilePhoto from "@/assets/pranavi-profile.jpeg";

const HeroSection = () => (
  <section id="about" className="min-h-screen flex items-center pt-20 pb-16">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
        {/* Photo */}
        <div className="flex-shrink-0 animate-fade-in">
          <div className="relative group">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary to-accent opacity-50 blur-md group-hover:opacity-80 transition-opacity duration-500" />
            <div className="relative w-52 h-52 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border-2 border-primary/50">
              <img
                src={profilePhoto}
                alt="Pranavi NKB, Software Developer"
                width={280}
                height={280}
                className="w-full h-full object-cover scale-[1.35] origin-[58%_32%]"
              />
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="text-center md:text-left animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <p className="font-mono text-primary text-sm mb-2">Hello, I'm</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-3 gradient-text">
            Pranavi NKB
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-xl">
            Software Developer
          </p>
          <p className="text-secondary-foreground/80 leading-relaxed max-w-xl mb-8">
            Aspiring Software Developer with MERN stack and AI-integration internship experience, seeking to build a successful IT career by applying programming expertise, analytical thinking and problem-solving to develop effective software solutions. Eager to contribute to innovative technology projects, understand diverse business requirements and deliver meaningful results while continuously expanding technical capabilities in a growth-oriented environment.
          </p>

          <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start">
            <a
              href="/Pranavi_NKB_Resume.pdf"
              download="Pranavi_NKB_Resume.pdf"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Download size={18} /> Download Resume
            </a>
            <a href="https://github.com/pranavibalaji" target="_blank" rel="noreferrer" aria-label="Visit Pranavi's GitHub profile" className="p-3 rounded-lg border border-border hover:border-primary/50 hover:text-primary transition-all duration-200">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/in/pranavi-nkb" target="_blank" rel="noreferrer" aria-label="Visit Pranavi's LinkedIn profile" className="p-3 rounded-lg border border-border hover:border-primary/50 hover:text-primary transition-all duration-200">
              <Linkedin size={20} />
            </a>
            <a href="mailto:pranavibalaji656@gmail.com" aria-label="Email Pranavi" className="p-3 rounded-lg border border-border hover:border-primary/50 hover:text-primary transition-all duration-200">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
