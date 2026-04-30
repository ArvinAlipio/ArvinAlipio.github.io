import { Button } from "@/components/ui/button";
import Reveal from "./Reveal";
import Section from "./Section";

const About = () => {
  return (
    <Section id="about" className="overflow-hidden">
      <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <Reveal direction="left" className="relative">
          <div className="premium-card mesh-panel p-5 md:p-6 relative">
            <div className="aspect-[0.95] rounded-[1.5rem] overflow-hidden">
              <img
                src="/profile_photo_1.jpg"
                alt="Arvin Alipio portrait"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 right-6 rounded-2xl border border-white/80 bg-white/85 px-4 py-3 shadow-lg backdrop-blur hidden md:block">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Approach</p>
              <pre className="text-xs text-muted-foreground mt-2">
                <code>{'while (!done) {\n  refineAndShip();\n}'}</code>
              </pre>
            </div>
          </div>
        </Reveal>

        <Reveal direction="right">
          <div className="premium-card p-8 md:p-10">
            <span className="eyebrow">About me</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-6">
              I build software that stays
              <span className="gradient-text"> practical and polished</span>
            </h2>

            <div className="space-y-5 text-lg text-muted-foreground mt-6 leading-relaxed">
              <p>
                I am a software engineer with 7+ years of experience building web applications,
                APIs, internal platforms, and mobile products across both product-focused and client-facing work.
              </p>

              <p>
                My strongest freelance value is helping turn ideas into practical, maintainable software.
                That includes full-stack delivery, backend and API work, product MVP execution, and app builds
                that stay grounded in real user needs.
              </p>

              <p>
                I also bring Agile project experience and an automation mindset, which helps when a project
                needs structure, prioritization, and cleaner operational workflows in addition to code.
              </p>
            </div>

            <div className="soft-divider mt-8" />

            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild className="rounded-full bg-accent px-6 text-white hover:bg-accent/90">
                <a href="#contact">Get in Touch</a>
              </Button>
              <Button asChild variant="outline" className="rounded-full border-white/80 bg-white/70 px-6 hover:bg-white">
                <a href="#experience">See Experience</a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
};

export default About;
