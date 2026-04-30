import { Badge } from "@/components/ui/badge";
import Reveal from "./Reveal";
import Section from "./Section";

const strengths = [
  {
    title: "End-to-End Builds",
    description: "From product framing to implementation, I can take an idea into a working release with clear scope and real momentum.",
  },
  {
    title: "Practical Architecture",
    description: "I favor simple, maintainable systems that fit the needs of the product instead of overbuilt solutions.",
  },
  {
    title: "Delivery Awareness",
    description: "I can contribute both as an engineer and as a delivery-minded partner inside Agile teams and client projects.",
  },
  {
    title: "Automation Mindset",
    description: "I look for ways to reduce repetitive work through thoughtful automation and AI-assisted workflows where they are useful.",
  },
];

const ValueProposition = () => {
  return (
    <Section id="value">
      <div className="grid gap-10 md:grid-cols-[0.92fr_1.08fr] md:items-start">
        <Reveal direction="left">
          <div className="premium-card mesh-panel p-8 md:p-10 h-full">
            <span className="eyebrow">Why work with me</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-6">
              Built for <span className="gradient-text">freelance delivery</span>
            </h2>
            <p className="text-lg text-muted-foreground mt-5 leading-relaxed">
              I work best where product thinking, implementation quality, and delivery discipline
              need to come together. That makes me a strong fit for client work that needs more
              than ticket-by-ticket coding.
            </p>
            <div className="flex flex-wrap gap-2 pt-6">
              <Badge className="rounded-full bg-accent px-4 py-2 text-white">Full-Stack Web Development</Badge>
              <Badge className="rounded-full bg-primary px-4 py-2 text-white">API Design & Delivery</Badge>
              <Badge className="rounded-full bg-blue-500 px-4 py-2 text-white">Mobile App Development</Badge>
              <Badge className="rounded-full bg-slate-700 px-4 py-2 text-white">Agile PM</Badge>
              <Badge className="rounded-full bg-emerald-600 px-4 py-2 text-white">AI Automation</Badge>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {strengths.map((strength, index) => (
            <Reveal key={strength.title} delay={index * 80}>
              <article className="group premium-card p-6 md:p-7 relative overflow-hidden h-full">
                <div className="card-hover-ring" />
                <div className="relative">
                  <h3 className="font-semibold text-xl">{strength.title}</h3>
                  <p className="text-muted-foreground mt-3 leading-relaxed">{strength.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default ValueProposition;
