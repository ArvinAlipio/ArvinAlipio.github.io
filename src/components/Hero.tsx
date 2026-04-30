import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import Section from "./Section";

const Hero = () => {
  return (
    <Section id="hero" className="h-screen flex items-center justify-center relative tech-pattern" fullWidth>
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent"></div>
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 animate-fade-in">
        <p className="text-accent font-semibold uppercase tracking-[0.25em] mb-3">Arvin Alipio</p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          Freelance Full-Stack, API, and App Developer
        </h1>
        <p className="text-lg md:text-xl mb-4 max-w-3xl mx-auto">
          I build practical digital products, APIs, and mobile experiences for founders,
          teams, and businesses that need solid execution from idea to shipped product.
        </p>
        <p className="text-sm md:text-base text-muted-foreground mb-8 max-w-2xl mx-auto">
          Primary focus: freelance development for web, backend, and app projects.
          Secondary focus: Agile delivery support and AI automation work.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white">
            <a href="#apps">See Apps Built</a>
          </Button>
          <Button asChild variant="outline" size="lg" className="group">
            <a href="#contact" className="flex items-center">
              Start a Conversation
              <ArrowDown size={16} className="ml-2 group-hover:translate-y-1 transition-transform" />
            </a>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent"></div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown size={24} className="text-accent" />
      </div>
    </Section>
  );
};

export default Hero;
