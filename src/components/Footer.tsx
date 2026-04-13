const Footer = () => (
  <footer className="border-t border-border py-8">
    <div className="container mx-auto px-4 text-center">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} Pranavi NKB. All rights reserved.
      </p>
      <p className="text-xs text-muted-foreground/60 mt-1 font-mono">
        Built with React & Tailwind CSS
      </p>
    </div>
  </footer>
);

export default Footer;
