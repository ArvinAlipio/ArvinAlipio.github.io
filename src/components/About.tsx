import { Button } from "@/components/ui/button";
import Section from "./Section";

const About = () => {
  return (
    <Section id="about" className="overflow-hidden">
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="w-full md:w-2/5 animate-fade-in-left relative">
          <div className="aspect-square max-w-md mx-auto relative">
            <div className="absolute inset-0 rounded-2xl border-2 border-accent/20 transform rotate-6"></div>
            <div className="h-full w-full bg-gradient-to-br from-accent/20 to-blue-500/20 rounded-2xl overflow-hidden">
              <div className="h-full w-full flex items-center justify-center text-accent">
                <img
                  src="/profile_photo_1.jpg"
                  alt="Profile picture"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 bg-card p-3 rounded-md shadow-lg border rotate-3 hidden md:block">
            <pre className="text-xs text-muted-foreground">
              <code>{'while(!success) {\n  trySomethingNew();\n}'}</code>
            </pre>
          </div>
        </div>

        <div className="w-full md:w-3/5 animate-fade-in-right">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>

          <div className="space-y-4 text-lg">
            <p>
              I am a software engineer with 7+ years of experience building web applications,
              APIs, internal platforms, and mobile products across both product-focused and client-facing work.
            </p>

            <p>
              My strongest freelance value is helping turn ideas into practical, maintainable software.
              That includes full-stack delivery, backend/API work, product MVP execution, and app builds
              that stay grounded in real user needs.
            </p>

            <p>
              I also bring Agile project experience and an automation mindset, which helps when a project
              needs structure, prioritization, and cleaner operational workflows in addition to code.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild className="bg-accent hover:bg-accent/90 text-white">
              <a href="#contact">Get in Touch</a>
            </Button>
            <Button asChild variant="outline">
              <a href="#experience">See Experience</a>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
