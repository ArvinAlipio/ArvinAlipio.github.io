import Reveal from "./Reveal";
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
    <Section id="experience" className="section-wash">
      <Reveal className="text-center mb-14">
        <span className="eyebrow">Experience</span>
        <h2 className="text-3xl md:text-5xl font-bold mt-5">
          Engineering <span className="gradient-text">Journey</span>
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-4 leading-relaxed">
          Seven-plus years across product delivery, client work, internal platforms, and Agile team execution.
        </p>
      </Reveal>

      <div className="space-y-6 max-w-5xl mx-auto">
        {timelineItems.map((item, index) => (
          <Reveal key={`${item.company}-${item.title}`} delay={index * 70}>
            <article className="group premium-card p-6 md:p-7 relative overflow-hidden">
              <div className="card-hover-ring" />
              <div className="relative flex flex-col gap-5 md:flex-row md:items-start">
                <Avatar className="w-16 h-16 border border-white shadow-md">
                  <AvatarImage src={item.logo} alt={item.company} />
                  <AvatarFallback>{item.company.substring(0, 2)}</AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-[#0f2a63]">{item.title}</h3>
                      <p className="text-accent font-medium mt-1">{item.company}</p>
                    </div>
                    <p className="self-start rounded-full border border-white/80 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      {item.year}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-3 text-muted-foreground">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 leading-relaxed">
                        <span className="text-accent font-semibold">-</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default ExperienceTimeline;
