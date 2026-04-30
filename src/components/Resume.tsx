import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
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
    <Section id="resume" className="bg-accent/5">
      <div className="relative mx-auto max-w-5xl">
        <div className="absolute -top-6 -left-6 w-12 h-12 border-t-2 border-l-2 border-accent"></div>
        <div className="absolute -bottom-6 -right-6 w-12 h-12 border-b-2 border-r-2 border-accent"></div>

        <div className="bg-card border rounded-2xl shadow-lg p-8 md:p-12 animate-fade-in">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Resume & Experience Snapshot
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Need the full background? Download my resume for a concise overview of roles,
                shipped product work, and technical experience across web, API, mobile, and Agile delivery.
              </p>

              <div className="grid gap-4">
                {snapshotItems.map((item) => (
                  <div key={item.title} className="rounded-xl border bg-background/70 p-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent mb-2">
                      {item.title}
                    </p>
                    <p className="text-muted-foreground">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border bg-background/80 p-6 md:p-8">
              <h3 className="text-2xl font-bold">At a Glance</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 mt-6">
                <div className="rounded-xl border p-4 text-center">
                  <h4 className="text-3xl font-bold text-accent">7+</h4>
                  <p className="text-sm text-muted-foreground mt-2">Years in Software Engineering</p>
                </div>
                <div className="rounded-xl border p-4 text-center">
                  <h4 className="text-3xl font-bold text-accent">4</h4>
                  <p className="text-sm text-muted-foreground mt-2">Product Apps Built</p>
                </div>
                <div className="rounded-xl border p-4 text-center">
                  <h4 className="text-lg font-bold text-accent">Web, API, Mobile</h4>
                  <p className="text-sm text-muted-foreground mt-2">Primary Freelance Focus</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 mt-8">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-white"
                  onClick={handleDownload}
                >
                  <Download className="mr-2 h-5 w-5" /> Download Resume
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="#apps">View Apps Built</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Resume;
