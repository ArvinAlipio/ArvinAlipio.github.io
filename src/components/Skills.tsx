import { Badge } from "@/components/ui/badge";
import Reveal from "./Reveal";
import Section from "./Section";

const primaryServices = [
  {
    title: "Full-Stack MVP Build",
    bestFor: "Best for founders and teams turning an idea into a working product.",
    outcome:
      "I design and build practical web products with clear scope, maintainable architecture, and production-ready foundations.",
    proof: "Supports product-style builds across web, backend, and app work.",
    tags: ["React", "TypeScript", "Laravel", "Node.js"],
  },
  {
    title: "API Development",
    bestFor: "Best for products that need reliable backend logic, integrations, or structured data flows.",
    outcome:
      "I implement API layers that are clean, scalable, and aligned with the real needs of the product instead of unnecessary complexity.",
    proof: "Relevant for client work, internal platforms, and app-connected services.",
    tags: ["REST APIs", "Laravel", "Express", "System Integration"],
  },
  {
    title: "Mobile App Development",
    bestFor: "Best for lightweight consumer or utility apps that need fast execution and clear UX.",
    outcome:
      "I build focused mobile experiences with strong product framing, practical feature scope, and maintainable app architecture.",
    proof: "Backed by four shipped app builds with local-first and premium feature patterns.",
    tags: ["Expo", "React Native", "SQLite", "Offline-First"],
  },
  {
    title: "Internal Tool Development",
    bestFor: "Best for teams replacing repetitive manual work with tailored software.",
    outcome:
      "I build operational tools that reduce friction, improve visibility, and support real day-to-day workflows.",
    proof: "Aligned with experience in enterprise, platform, and workflow-focused delivery.",
    tags: ["Dashboards", "CRUD Systems", "Workflow Tools", "Operations"],
  },
];

const secondaryServices = [
  {
    title: "Agile Delivery Support",
    bestFor: "Best for teams that need stronger Agile execution alongside hands-on engineering support.",
    outcome:
      "I support delivery through practical Scrum and Agile execution, helping teams stay aligned, unblock work, and maintain steady progress.",
    proof:
      "Backed by Scrum Master experience, PSM I certification, and working knowledge of Agile principles, sprint planning, stand-ups, reviews, retrospectives, and backlog refinement.",
    tags: ["Scrum Master", "PSM I Certified", "Agile Principles", "Scrum Ceremonies"],
  },
  {
    title: "AI Automation Workflows",
    bestFor: "Best for businesses and teams looking to reduce repetitive work with practical AI-assisted workflows.",
    outcome:
      "I build straightforward AI automation flows for research, drafting, task support, and process acceleration using tools I actively know and can use productively.",
    proof:
      "Strongest fit includes Generative AI workflows, OpenAI and ChatGPT integrations, Codex-assisted implementation, and n8n-based automation pipelines.",
    tags: ["Generative AI", "OpenAI", "ChatGPT", "Codex", "n8n"],
  },
];

const workStyle = [
  "I prefer simple, maintainable solutions over inflated architecture.",
  "I work well from MVP framing through implementation and iteration.",
  "I bring both hands-on engineering execution and delivery-minded thinking.",
  "I adapt well to product, client, and internal software contexts.",
];

const coreTechnologies = [
  "React",
  "React Native",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express",
  "PHP",
  "Laravel",
  "REST APIs",
  "SQL",
  "SQLite",
  "AWS",
  "Azure",
  "Docker",
  "CI/CD",
  "Zustand",
];

const Skills = () => {
  return (
    <Section id="skills">
      <Reveal className="text-center mb-14">
        <span className="eyebrow">Skills and services</span>
        <h2 className="text-3xl md:text-5xl font-bold mt-5">
          A focused mix of delivery, engineering,
          <span className="gradient-text"> and practical support</span>
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-4 leading-relaxed">
          The strongest fit is freelance product and engineering work: full-stack web apps, API delivery,
          and mobile app builds, with Agile PM and AI automation as secondary support.
        </p>
      </Reveal>

      <div className="space-y-8">
        <div>
          <Reveal className="mb-6">
            <h3 className="text-2xl font-bold">Primary Services</h3>
            <p className="text-muted-foreground mt-2">
              Outcome-focused offers for freelance clients and product teams.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {primaryServices.map((service, index) => (
              <Reveal key={service.title} delay={index * 80}>
                <article className="group premium-card p-6 md:p-7 relative overflow-hidden h-full">
                  <div className="card-hover-ring" />
                  <div className="relative">
                    <h4 className="text-xl font-semibold">{service.title}</h4>
                    <p className="text-sm font-medium text-accent mt-3">{service.bestFor}</p>
                    <p className="text-muted-foreground mt-4 leading-relaxed">{service.outcome}</p>
                    <p className="text-sm text-muted-foreground mt-4 leading-relaxed">{service.proof}</p>
                    <div className="flex flex-wrap gap-2 mt-5">
                      {service.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="rounded-full border-white/70 bg-white/75 px-3 py-1 text-foreground/80">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal className="mb-6">
            <h3 className="text-2xl font-bold">Secondary Support</h3>
            <p className="text-muted-foreground mt-2">
              Helpful when a project needs stronger delivery structure or practical AI-assisted workflows.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {secondaryServices.map((service, index) => (
              <Reveal key={service.title} delay={index * 90}>
                <article className="group premium-card p-6 md:p-7 relative overflow-hidden h-full">
                  <div className="card-hover-ring" />
                  <div className="relative">
                    <h4 className="text-xl font-semibold">{service.title}</h4>
                    <p className="text-sm font-medium text-accent mt-3">{service.bestFor}</p>
                    <p className="text-muted-foreground mt-4 leading-relaxed">{service.outcome}</p>
                    <p className="text-sm text-muted-foreground mt-4 leading-relaxed">{service.proof}</p>
                    <div className="flex flex-wrap gap-2 mt-5">
                      {service.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="rounded-full border-white/70 bg-white/75 px-3 py-1 text-foreground/80">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal>
          <article className="premium-card p-6 md:p-8">
            <h3 className="text-2xl font-bold">How I Work</h3>
            <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 mt-6">
              <div className="space-y-3">
                {workStyle.map((item) => (
                  <div key={item} className="flex gap-3 text-muted-foreground leading-relaxed">
                    <span className="text-accent font-semibold">-</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent mb-3">
                  Core Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {coreTechnologies.map((item) => (
                    <Badge key={item} variant="outline" className="rounded-full bg-white/70 px-3 py-1">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </Section>
  );
};

export default Skills;
