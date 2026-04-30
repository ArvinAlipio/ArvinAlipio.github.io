import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import Reveal from "./Reveal";
import Section from "./Section";

const snapshotItems = [
  {
    title: "Experience",
    value: "7+ years in software engineering across product, client, and internal platform work.",
  },
  {
    title: "Technical Focus",
    value: "Full-stack web development, API delivery, mobile app development, and maintainable product execution.",
  },
  {
    title: "Delivery Support",
    value: "Agile PM experience that helps with planning, coordination, and execution alongside engineering work.",
  },
];

const Resume = () => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/ArvinAlipio_Resume.pdf";
    link.download = "Arvin_Alipio_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Section id="resume" className="section-wash">
      <Reveal>
        <div className="relative mx-auto max-w-5xl">
          <div className="premium-card p-8 md:p-12 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.12),transparent_32%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_0.92fr] lg:items-start">
              <div>
                <span className="eyebrow">Resume</span>
                <h2 className="text-3xl md:text-5xl font-bold mt-6">
                  Resume & <span className="gradient-text">Experience Snapshot</span>
                </h2>
                <p className="text-lg text-muted-foreground mt-5 leading-relaxed">
                  Need the full background? Download my resume for a concise overview of roles,
                  shipped product work, and technical experience across web, API, mobile, and Agile delivery.
                </p>

                <div className="grid gap-4 mt-8">
                  {snapshotItems.map((item, index) => (
                    <Reveal key={item.title} delay={index * 80}>
                      <div className="rounded-[1.25rem] border border-white/75 bg-white/75 p-5 backdrop-blur">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent mb-2">
                          {item.title}
                        </p>
                        <p className="text-muted-foreground leading-relaxed">{item.value}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-white/80 bg-white/78 p-6 md:p-8 backdrop-blur">
                <h3 className="text-2xl font-bold">At a Glance</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 mt-6">
                  <div className="rounded-[1.15rem] border border-white/80 bg-white/80 p-4 text-center">
                    <h4 className="text-3xl font-bold text-accent">7+</h4>
                    <p className="text-sm text-muted-foreground mt-2">Years in Software Engineering</p>
                  </div>
                  <div className="rounded-[1.15rem] border border-white/80 bg-white/80 p-4 text-center">
                    <h4 className="text-3xl font-bold text-accent">4</h4>
                    <p className="text-sm text-muted-foreground mt-2">Product Apps Built</p>
                  </div>
                  <div className="rounded-[1.15rem] border border-white/80 bg-white/80 p-4 text-center">
                    <h4 className="text-lg font-bold text-accent">Web, API, Mobile</h4>
                    <p className="text-sm text-muted-foreground mt-2">Primary Freelance Focus</p>
                  </div>
                </div>

                <div className="soft-divider mt-8" />

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 mt-8">
                  <Button
                    size="lg"
                    className="rounded-full bg-accent text-white hover:bg-accent/90"
                    onClick={handleDownload}
                  >
                    <Download className="mr-2 h-5 w-5" /> Download Resume
                  </Button>
                  <Button asChild size="lg" variant="outline" className="rounded-full border-white/80 bg-white/70 hover:bg-white">
                    <a href="#apps">View Apps Built</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
};

export default Resume;
