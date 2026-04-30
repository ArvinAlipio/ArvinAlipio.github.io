import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";
import Reveal from "./Reveal";
import Section from "./Section";

const contactItems = [
  {
    icon: Mail,
    title: "Email",
    content: "arvinalipio@gmail.com",
    href: "mailto:arvinalipio@gmail.com",
  },
  {
    icon: Phone,
    title: "Phone",
    content: "+63 (925) 568-1548",
    href: "tel:+639255681548",
  },
  {
    icon: MapPin,
    title: "Location",
    content: "Philippines",
  },
];

const Contact = () => {
  return (
    <Section id="contact">
      <Reveal className="text-center mb-14">
        <span className="eyebrow">Contact</span>
        <h2 className="text-3xl md:text-5xl font-bold mt-5">
          Get in <span className="gradient-text">touch</span>
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-4 leading-relaxed">
          If you need help with a web app, API, mobile app, or delivery-focused product build,
          I am open to freelance conversations.
        </p>
      </Reveal>

      <div className="grid gap-8 md:grid-cols-[0.95fr_1.05fr] md:items-center max-w-6xl mx-auto">
        <Reveal direction="left">
          <div className="space-y-6">
            <Card className="premium-card border-white/75 bg-white/82 shadow-none">
              <CardHeader>
                <CardTitle className="text-2xl">Contact Information</CardTitle>
                <CardDescription className="text-base">
                  Reach out if you have a project, contract opportunity, or product idea to discuss.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="rounded-2xl border border-white/75 bg-white/72 p-4">
                      <div className="flex items-start space-x-4">
                        <div className="rounded-xl bg-accent/10 p-3 text-accent">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{item.title}</h3>
                          {item.href ? (
                            <a href={item.href} className="text-muted-foreground mt-1 block hover:text-accent transition-colors">
                              {item.content}
                            </a>
                          ) : (
                            <p className="text-muted-foreground mt-1">{item.content}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="premium-card bg-accent text-white shadow-none">
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-2">Current Availability</h3>
                <p className="opacity-90 leading-relaxed">
                  Available for freelance development work, with secondary support for Agile PM and AI automation initiatives.
                </p>
              </CardContent>
            </Card>
          </div>
        </Reveal>

        <Reveal direction="right">
          <div className="premium-card mesh-panel p-5 md:p-6 relative">
            <div className="aspect-[0.98] rounded-[1.5rem] overflow-hidden">
              <img
                src="/profile_picture_2.jpg"
                alt="Arvin Alipio profile"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 right-6 rounded-2xl border border-white/80 bg-white/85 px-4 py-3 shadow-lg backdrop-blur hidden md:block">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Connection</p>
              <pre className="text-xs text-muted-foreground mt-2">
                <code>{'const connect = async () => {\n  await sayHello();\n}'}</code>
              </pre>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
};

export default Contact;
