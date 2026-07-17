import { ArrowUpRight, Rocket } from "lucide-react";

const PROJECTS = [
  {
    number: "01",
    badge: "QA & Business Analysis",
    title: "BuzzyGen",
    role: "Business Analyst & QA Engineer",
    description:
      "Led requirement gathering and QA for a project management platform.",
    points: ["Wrote user stories & test cases", "Managed defect lifecycle in Jira"],
    tags: ["Jira", "Postman", "Agile"],
  },
  {
    number: "02",
    badge: "Full-Stack Testing",
    title: "WanderHub",
    role: "QA Engineer",
    description:
      "Testing strategy for a full-stack travel app using Agile methodology.",
    points: ["Tested APIs via Postman", "Tracked bugs & DB calls with SQL"],
    tags: ["Postman", "SQL", "Scrum"],
  },
  {
    number: "03",
    badge: "Healthcare ML",
    title: "PCOS Prediction",
    role: "Data Analyst",
    description:
      "Supervised classification model predicting PCOS from patient data.",
    points: ["Feature selection & EDA", "Evaluated precision & recall"],
    tags: ["Python", "Scikit-learn", "Pandas"],
  },
  {
    number: "04",
    badge: "Financial ML",
    title: "Credit Risk Analysis",
    role: "Data Analyst",
    description:
      "Regression model predicting loan amounts and credit risk.",
    points: ["Cleaned raw financial data", "Built predictive regression model"],
    tags: ["Python", "Regression", "NumPy"],
  },
  {
    number: "05",
    badge: "Socioeconomic Analysis",
    title: "World Happiness Report",
    role: "Data Analyst",
    description:
      "Analyzed socioeconomic trends across South Asia and the Middle East.",
    points: ["Explored happiness indicators", "Visualized regional patterns"],
    tags: ["Python", "EDA", "Pandas"],
  },
  {
    number: "06",
    badge: "Computer Vision & NLP",
    title: "Sign Language & Spam Detection",
    role: "Data Analyst",
    description:
      "Dual ML models for image and text classification.",
    points: ["End-to-end ML pipeline", "CV + NLP classification models"],
    tags: ["Python", "CV", "NLP"],
  },
];

function ProjectCard({ project }) {
  return (
    <div className="flex flex-col rounded-2xl border border-white/10 bg-[#120b1f]/70 p-4 backdrop-blur-sm">
      <div className="mb-2 flex items-start justify-between">
        <span className="font-display text-2xl font-bold text-white/60">
          {project.number}
        </span>
        <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-white">
          {project.badge}
        </span>
      </div>

      <h3 className="font-display text-lg font-bold leading-snug text-white">
        {project.title}
      </h3>
      <p className="mb-2 text-xs font-semibold text-[#c084fc]">
        {project.role}
      </p>

      <p className="mb-2 text-sm leading-snug text-white/60">
        {project.description}
      </p>

      <ul className="mb-3 flex flex-col gap-2">
        {project.points.map((point) => (
          <li key={point} className="flex items-start gap-2 text-xs text-white/60">
            <ArrowUpRight size={12} className="mt-0.5 shrink-0 text-[#c084fc]" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="work"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 py-16 md:px-16 lg:pl-32"
    >
      {/* ambient glows, matching About & Skills */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#a855f7]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#7c3aed]/15 blur-[110px]" />

      <div className="relative mx-auto w-full max-w-6xl">
        {/* heading badge, same treatment as About & Skills */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#a855f7] px-6 py-2.5 shadow-[0_10px_40px_rgba(168,85,247,0.35)]">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Featured Projects
          </h2>
          <Rocket size={20} className="text-white" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}