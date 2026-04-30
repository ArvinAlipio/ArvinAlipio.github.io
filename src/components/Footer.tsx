import { Github, Linkedin } from "lucide-react";
import Reveal from "./Reveal";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-14">
      <Reveal>
        <div className="container mx-auto max-w-6xl px-6 md:px-8">
          <div className="premium-card px-6 py-8 md:px-8 md:py-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <a
                  href="#hero"
                  className="text-xl font-heading font-bold tracking-[-0.04em] text-foreground"
                >
                  Arvin Alipio<span className="text-accent">.</span>
                </a>
                <p className="text-muted-foreground text-sm mt-2">
                  © {currentYear} Arvin Alipio. All rights reserved.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/arvinalipio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/80 bg-white/72 p-3 text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:text-accent"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/in/arvin-alipio-b06b78143/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/80 bg-white/72 p-3 text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:text-accent"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
              </div>

              <a
                href="#hero"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
              >
                Back to top
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </footer>
  );
};

export default Footer;
