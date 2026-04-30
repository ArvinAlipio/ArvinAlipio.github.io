import { Badge } from "@/components/ui/badge";
import Section from "./Section";

const ValueProposition = () => {
  return (
    <Section id="value" className="bg-muted/50">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="w-full md:w-1/2 space-y-6 animate-fade-in-right">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Built for <span className="gradient-text">Freelance Delivery</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            I work best where product thinking, technical implementation, and delivery discipline
            need to come together. That makes me a strong fit for client work that needs more than
            just ticket-by-ticket coding.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <Badge className="bg-accent hover:bg-accent/90 text-white">Full-Stack Web Development</Badge>
            <Badge className="bg-primary hover:bg-primary/90">API Design & Delivery</Badge>
            <Badge className="bg-blue-500 hover:bg-blue-500/90 text-white">Mobile App Development</Badge>
            <Badge className="bg-slate-700 hover:bg-slate-700/90 text-white">Agile PM</Badge>
            <Badge className="bg-emerald-600 hover:bg-emerald-600/90 text-white">AI Automation</Badge>
          </div>
        </div>

        <div className="w-full md:w-1/2 grid grid-cols-2 gap-4 animate-fade-in-left">
          <div className="bg-card rounded-lg p-6 shadow-sm border">
            <h3 className="font-semibold text-lg mb-2">End-to-End Builds</h3>
            <p className="text-muted-foreground">
              From product framing to implementation, I can take an idea into a working release.
            </p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-sm border">
            <h3 className="font-semibold text-lg mb-2">Practical Architecture</h3>
            <p className="text-muted-foreground">
              I favor clear, maintainable solutions that match the real scope of the product.
            </p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-sm border">
            <h3 className="font-semibold text-lg mb-2">Agile Delivery Support</h3>
            <p className="text-muted-foreground">
              I can contribute both as an engineer and as a delivery-minded partner in Agile teams.
            </p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-sm border">
            <h3 className="font-semibold text-lg mb-2">Automation Mindset</h3>
            <p className="text-muted-foreground">
              I look for opportunities to remove repetitive work through clean automation and AI-assisted workflows.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default ValueProposition;
