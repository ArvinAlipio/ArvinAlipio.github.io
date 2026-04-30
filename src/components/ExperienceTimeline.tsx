import Section from "./Section";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const timelineItems = [
  {
    year: "2023-2026",
    title: "Application Development Senior Analyst",
    company: "Accenture",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqJpgQxCXa_ut0bLFycTpPzoQXnYvgedz1Lg&s?w=200&h=200&fit=crop&q=80",
    highlights: [
      "Delivered full-stack development work for client-facing initiatives across multiple engagements.",
      "Performed code reviews and reinforced quality practices for maintainable releases.",
      "Supported Agile delivery as a subject matter resource for process improvement and team execution.",
    ],
  },
  {
    year: "2021-2023",
    title: "Senior Full Stack Developer & Process Automation Developer",
    company: "DBC Philippines",
    logo: "https://media.glassdoor.com/sqll/5352089/dbc-philippines-squareLogo-1658877747906.png?w=200&h=200&fit=crop&q=80",
    highlights: [
      "Built full-stack solutions for conveyancing and real-estate process improvements.",
      "Worked in Agile delivery teams focused on streamlining complex operational workflows.",
      "Contributed to Azure-based automation efforts that reduced manual process overhead.",
    ],
  },
  {
    year: "2020-2021",
    title: "Software Engineer",
    company: "Cambridge University Press & Assessment",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCAjWN1Lk21MLAU12aLVRQ0BI5RvBPdy77hQ&s?w=200&h=200&fit=crop&q=80",
    highlights: [
      "Developed web features in collaboration with a cross-functional engineering team.",
      "Worked within Agile delivery cycles to ship and refine product work consistently.",
      "Contributed to software supporting a globally recognized education organization.",
    ],
  },
  {
    year: "2019-2020",
    title: "Full-Stack Web Developer & SAP Basis Administrator",
    company: "DXC Technology",
    logo: "https://upload.wikimedia.org/wikipedia/commons/7/73/DXC_Tech.png?w=200&h=200&fit=crop&q=80",
    highlights: [
      "Helped build a new internal knowledge management system for company employees.",
      "Maintained the legacy KMS while the newer platform was being delivered.",
      "Handled parallel SAP Basis support responsibilities for partner accounts.",
    ],
  },
  {
    year: "2018-2019",
    title: "Software Engineer",
    company: "Commude Philippines",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb6d17TimSc69vKXnkDP53LO5xgJkLELJFHQ&s?w=200&h=200&fit=crop&q=80",
    highlights: [
      "Focused on back-end web development within an engineering team environment.",
      "Helped facilitate stand-ups, deployments, and developer handoffs.",
      "Supported mentoring and training efforts for interns and junior contributors.",
    ],
  },
  {
    year: "2018",
    title: "Software Engineering Intern",
    company: "Commude Philippines",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb6d17TimSc69vKXnkDP53LO5xgJkLELJFHQ&s?w=200&h=200&fit=crop&q=80",
    highlights: [
      "Built foundational back-end and MVC framework experience in a production team setting.",
      "Participated in team collaboration, testing, and delivery support tasks.",
      "Developed early mentoring and peer-support habits while working with fellow interns.",
    ],
  },
];

const ExperienceTimeline = () => {
  return (
    <Section id="experience">
      <div className="text-center mb-12 animate-fade-in">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent mb-3">
          Experience
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Engineering <span className="gradient-text">Journey</span>
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Seven-plus years across product delivery, client work, internal platforms, and Agile team execution.
        </p>
      </div>

      <div className="space-y-6 max-w-5xl mx-auto">
        {timelineItems.map((item) => (
          <article key={`${item.company}-${item.title}`} className="rounded-2xl border bg-card p-6 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-start">
              <Avatar className="w-16 h-16 border shadow-sm">
                <AvatarImage src={item.logo} alt={item.company} />
                <AvatarFallback>{item.company.substring(0, 2)}</AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#001f54]">{item.title}</h3>
                    <p className="text-accent font-medium">{item.company}</p>
                  </div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {item.year}
                  </p>
                </div>

                <ul className="mt-4 space-y-2 text-muted-foreground">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2">
                      <span className="text-accent">-</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
};

export default ExperienceTimeline;
