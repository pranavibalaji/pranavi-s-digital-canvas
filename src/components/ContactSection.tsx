import { Mail, Phone, Github, Linkedin } from "lucide-react";

const contacts = [
  { icon: Mail, label: "Email", value: "pranavibalaji656@gmail.com", href: "mailto:pranavibalaji656@gmail.com" },
  { icon: Phone, label: "Phone", value: "9043224166", href: "tel:9043224166" },
  { icon: Github, label: "GitHub", value: "github.com/pranavibalaji", href: "https://github.com/pranavibalaji" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/pranavi-nkb", href: "https://linkedin.com/in/pranavi-nkb" },
];

const ContactSection = () => (
  <section id="contact" className="py-20">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 gradient-text">Get In Touch</h2>
      <p className="text-muted-foreground text-center mb-12">Let's connect</p>

      <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
        {contacts.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="bg-card border border-border rounded-xl p-5 card-glow flex items-center gap-4 group"
          >
            <div className="bg-secondary p-3 rounded-lg group-hover:bg-primary/10 transition-colors">
              <c.icon className="text-primary" size={22} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{c.label}</p>
              <p className="text-sm font-medium">{c.value}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default ContactSection;
