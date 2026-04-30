import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import Section from "./Section";

const heroPoints = [
  "7+ years building software",
  "Web, API, and app delivery",
  "Freelance-first execution",
];

const Hero = () => {
  return (
    <Section id="hero" className="min-h-screen flex items-center justify-center relative tech-pattern overflow-hidden pt-28" fullWidth>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.16),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(20,184,166,0.14),transparent_24%)]" />
      <div className="absolute top-28 left-[8%] h-40 w-40 rounded-full bg-blue-500/10 blur-3xl float-slow" />
      <div className="absolute bottom-24 right-[10%] h-48 w-48 rounded-full bg-teal/10 blur-3xl float-delay" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8">
        <Reveal className="max-w-4xl mx-auto text-center">
          <span className="eyebrow">Freelance software engineer</span>
        </Reveal>

        <Reveal delay={90} className="max-w-5xl mx-auto text-center mt-6">
          <h1 className="text-4xl md:text-6xl xl:text-7xl font-heading font-bold leading-[1.02]">
            Full-stack, API, and app development with
            <span className="gradient-text"> thoughtful execution</span>
          </h1>
        </Reveal>

        <Reveal delay={180} className="max-w-3xl mx-auto text-center mt-6">
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            I build practical digital products for founders, teams, and businesses that need
            solid engineering, clean delivery, and software that feels intentionally crafted.
          </p>
        </Reveal>

        <Reveal delay={260} className="max-w-2xl mx-auto text-center mt-4">
          <p className="text-sm md:text-base text-muted-foreground">
            Primary focus: freelance web, backend, and app work. Secondary focus: Agile delivery
            support and AI automation.
          </p>
        </Reveal>

        <Reveal delay={340} className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg" className="rounded-full bg-accent px-7 text-white shadow-[0_20px_40px_-22px_rgba(15,42,99,0.75)] hover:bg-accent/92">
            <a href="#apps">
              See Apps Built
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full border-white/80 bg-white/70 px-7 text-foreground hover:bg-white">
            <a href="#contact">Start a Conversation</a>
          </Button>
        </Reveal>

        <Reveal delay={420} className="mt-10">
          <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-3">
            {heroPoints.map((point) => (
              <div key={point} className="rounded-full border border-white/75 bg-white/72 px-4 py-2 text-sm font-medium text-foreground/80 shadow-sm backdrop-blur">
                {point}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={500} className="mx-auto mt-16 max-w-4xl">
          <div className="premium-card mesh-panel p-6 md:p-8">
            <div className="grid gap-5 md:grid-cols-3 text-left">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-accent font-semibold">Build style</p>
                <p className="mt-3 text-muted-foreground">Simple architecture, polished UI, and delivery that keeps momentum without unnecessary complexity.</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-accent font-semibold">Best fit</p>
                <p className="mt-3 text-muted-foreground">MVPs, client platforms, APIs, internal tools, and mobile products that need strong execution and product judgment.</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-accent font-semibold">Supporting strengths</p>
                <p className="mt-3 text-muted-foreground">Agile project support, Scrum experience, and practical AI automation where it meaningfully reduces repetitive work.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2 rounded-full border border-white/70 bg-white/72 px-4 py-2 text-xs font-medium text-muted-foreground backdrop-blur">
        <ArrowDown size={14} className="text-accent" />
        Scroll to explore
      </div>
    </Section>
  );
};

export default Hero;
