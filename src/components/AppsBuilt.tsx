import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Layers3, Smartphone } from "lucide-react";
import Section from "./Section";

const apps = [
  {
    name: "Pondo",
    fullName: "Pondo: Daily Savings Tracker",
    image: "/apps/pondo-icon.png",
    marketingUrl: "https://pondowebsite.vercel.app/",
    summary:
      "A mobile savings habit tracker built to make daily saving feel simple, visual, and sustainable.",
    problem:
      "Many users want to build a savings habit without the complexity of a full budgeting platform.",
    approach:
      "I designed Pondo around a fast daily check-in loop, goal-based progress grids, reminders, and a local-first onboarding flow with backend sync tied to an anonymous install identity.",
    highlights: [
      "Expo mobile app paired with a Laravel backend for lightweight sync.",
      "Goal tracking, streaks, reminders, recent-entry edits, and premium analytics expansion.",
      "Freemium product design focused on habit formation instead of finance-heavy workflows.",
    ],
    stack: ["Expo", "React Native", "TypeScript", "Laravel", "React Query", "Zustand"],
  },
  {
    name: "Invo",
    fullName: "Invo: Inventory Simplified",
    image: "/apps/invo-icon.png",
    marketingUrl: "https://invo-app-website.vercel.app/",
    summary:
      "A local-first inventory and profit tracking app for small business owners who need clarity without ERP overhead.",
    problem:
      "Many small operators need stock and profit visibility, but typical tools are too complex, too expensive, or too dependent on cloud setup.",
    approach:
      "I built Invo as an offline-first mobile tool centered on products, stock movement, restocking, sales, and simple profit visibility with no login or backend dependency.",
    highlights: [
      "Fast product management flow designed to stay useful within seconds.",
      "SQLite-based local persistence with export and import backup support.",
      "Premium unlock for deeper insights while keeping the core workflow lightweight.",
    ],
    stack: ["Expo", "React Native", "TypeScript", "Expo Router", "SQLite", "Zustand"],
  },
  {
    name: "Alon",
    fullName: "Alon: Daily Reflection",
    image: "/apps/alon-icon.png",
    marketingUrl: "https://alon-app-website.vercel.app/",
    summary:
      "A calm self-reflection app that guides users through one meaningful question each day.",
    problem:
      "Reflection apps often become noisy journaling tools, which adds friction to a habit that should feel small and approachable.",
    approach:
      "I shaped Alon around a focused daily flow: one question, one answer, an optional reflection and mood, then a clear sense of closure backed by fully local persistence.",
    highlights: [
      "Offline-first product with structured daily entries and history views.",
      "Premium model includes an expanded question library plus export and import tools.",
      "Minimalist UX designed to reduce friction and keep the product emotionally calm.",
    ],
    stack: ["Expo", "React Native", "TypeScript", "Expo Router", "SQLite", "RevenueCat"],
  },
  {
    name: "OneKind",
    fullName: "OneKind: Do Good Daily",
    image: "/apps/onekind-icon.png",
    marketingUrl: "https://onekind-website.vercel.app/",
    summary:
      "A minimalist habit app that nudges people to do one real-world act of kindness each day.",
    problem:
      "Habit products can become overly gamified or attention-seeking, which works against the goal of encouraging real-world action.",
    approach:
      "I built OneKind as an offline-first mobile experience with one daily prompt, a short completion flow, reflections, reminders, and premium export and history tools.",
    highlights: [
      "Device-local prompt library and persistence for reliable offline use.",
      "Simple streak and month-history model that supports daily completion without clutter.",
      "Warm, intentionally lightweight product direction with premium expansion kept restrained.",
    ],
    stack: ["Expo", "React Native", "TypeScript", "Expo Router", "SQLite", "Notifications"],
  },
];

const AppsBuilt = () => {
  return (
    <Section id="apps" className="bg-muted/40">
      <div className="text-center mb-12 animate-fade-in">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent mb-3">
          Featured Work
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Apps <span className="gradient-text">Built</span>
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Four product-led app builds that show how I approach mobile UX, local-first architecture,
          premium feature design, and MVP execution.
        </p>
      </div>

      <div className="grid gap-6">
        {apps.map((app) => (
          <article
            key={app.name}
            className="rounded-3xl border bg-card shadow-sm overflow-hidden"
          >
            <div className="grid lg:grid-cols-[220px_1fr]">
              <div className="bg-gradient-to-br from-accent/10 via-background to-blue-500/10 p-8 flex items-center justify-center">
                <div className="w-32 h-32 md:w-36 md:h-36 rounded-[28px] overflow-hidden shadow-lg ring-1 ring-border bg-white">
                  <img
                    src={app.image}
                    alt={`${app.name} app icon`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="p-6 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="max-w-3xl">
                    <h3 className="text-2xl font-bold">{app.fullName}</h3>
                    <p className="text-base md:text-lg text-muted-foreground mt-2">{app.summary}</p>
                  </div>

                  <Button asChild className="bg-accent hover:bg-accent/90 text-white shrink-0">
                    <a href={app.marketingUrl} target="_blank" rel="noreferrer">
                      {`View ${app.name} Site`}
                      <ArrowUpRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>

                <div className="grid gap-6 mt-8 md:grid-cols-3">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <Layers3 className="h-4 w-4 text-accent" />
                      What it solves
                    </div>
                    <p className="text-sm text-muted-foreground">{app.problem}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <Smartphone className="h-4 w-4 text-accent" />
                      How I built it
                    </div>
                    <p className="text-sm text-muted-foreground">{app.approach}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm font-semibold text-foreground">Build highlights</div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {app.highlights.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-accent">-</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-6">
                  {app.stack.map((item) => (
                    <Badge key={item} variant="secondary" className="px-3 py-1">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
};

export default AppsBuilt;
