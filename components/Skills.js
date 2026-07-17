import { Wrench } from "lucide-react";

const SKILL_GROUPS = [
  {
    icon: "❗",
    title: "Quality Assurance",
    items: [
      { name: "Manual Testing", percent: 90 },
      { name: "API Testing (Postman)", percent: 85 },
      { name: "Test Case Design", percent: 90 },
      { name: "Selenium", percent: 70 },
      { name: "Jira & Bug Tracking", percent: 85 },
      { name: "Agile/Scrum", percent: 80 },
      { name: "SDLC/STLC", percent: 85 },
    ],
  },
  {
    icon: "🗄",
    title: "Data Analysis & ML",
    items: [
      { name: "Python (Pandas, NumPy)", percent: 85 },
      { name: "SQL", percent: 80 },
      { name: "Machine Learning", percent: 75 },
      { name: "Data Visualization", percent: 80 },
      { name: "Power BI", percent: 70 },
      { name: "Statistical Analysis", percent: 75 },
      { name: "Excel", percent: 85 },
    ],
  },
  {
    icon: "code",
    title: "Programming",
    items: [
      { name: "Python", percent: 85 },
      { name: "JavaScript", percent: 75 },
      { name: "SQL", percent: 80 },
      { name: "Java", percent: 75 },
      { name: "C++", percent: 70 },
      { name: "C", percent: 65 },
    ],
  },
];

// scattered tech word-cloud, sized/positioned to echo the reference image
const CLOUD_WORDS = [
  { text: "Ruby", top: "4%", left: "18%", size: "text-sm" },
  { text: "Swift", top: "3%", left: "32%", size: "text-sm" },
  { text: "Express", top: "2%", left: "48%", size: "text-3xl" },
  { text: "C", top: "14%", left: "27%", size: "text-xl" },
  { text: "Node", top: "13%", left: "38%", size: "text-base" },
  { text: "GraphQL", top: "14%", left: "50%", size: "text-sm" },
  { text: ".NET", top: "20%", left: "20%", size: "text-xs" },
  { text: "API", top: "20%", left: "42%", size: "text-sm" },
  { text: "Java", top: "27%", left: "6%", size: "text-lg" },
  { text: "PHP", top: "26%", left: "34%", size: "text-lg" },
  { text: "Figma", top: "27%", left: "55%", size: "text-base" },
  { text: "Visual Studio", top: "33%", left: "38%", size: "text-xs" },
  { text: "Angular", top: "38%", left: "24%", size: "text-2xl" },
  { text: "F#", top: "37%", left: "42%", size: "text-xs" },
  { text: "Python", top: "45%", left: "10%", size: "text-base" },
  { text: "C#", top: "45%", left: "25%", size: "text-base" },
  { text: "Git", top: "44%", left: "34%", size: "text-lg" },
  { text: "Azure", top: "44%", left: "44%", size: "text-sm" },
  { text: "JavaScript", top: "42%", left: "58%", size: "text-4xl" },
  { text: "C", top: "53%", left: "12%", size: "text-2xl" },
  { text: "React", top: "54%", left: "23%", size: "text-lg" },
  { text: "C++", top: "54%", left: "35%", size: "text-lg" },
  { text: "Photoshop", top: "55%", left: "45%", size: "text-sm" },
  { text: "CSS", top: "58%", left: "58%", size: "text-xl" },
  { text: "Next.js", top: "62%", left: "18%", size: "text-lg" },
  { text: "SQL", top: "63%", left: "30%", size: "text-base" },
  { text: "Java", top: "62%", left: "38%", size: "text-lg" },
  { text: "HTML", top: "62%", left: "48%", size: "text-base" },
  { text: "React", top: "63%", left: "58%", size: "text-base" },
  { text: "Styled-Components", top: "70%", left: "6%", size: "text-lg" },
  { text: "Django", top: "69%", left: "27%", size: "text-xs" },
  { text: "Type Script", top: "70%", left: "36%", size: "text-sm" },
  { text: "ChartJS", top: "76%", left: "38%", size: "text-2xl" },
  { text: "Adobe XD", top: "78%", left: "24%", size: "text-xs" },
];

function SkillBar({ name, percent }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-white">{name}</span>
        <span className="font-semibold text-white">{percent}%</span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-white"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-24 md:px-16 lg:pl-32"
    >
      {/* ambient glows, matching About */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#a855f7]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#7c3aed]/15 blur-[110px]" />

      {/* word-cloud backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        {CLOUD_WORDS.map((word, i) => (
          <span
            key={`${word.text}-${i}`}
            className={`absolute font-display font-bold text-white ${word.size}`}
            style={{ top: word.top, left: word.left }}
          >
            {word.text}
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* heading badge, same treatment as About */}
        <div className="mb-14 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#a855f7] px-6 py-2.5 shadow-[0_10px_40px_rgba(168,85,247,0.35)]">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Skills &amp; Expertise
          </h2>
          <Wrench size={20} className="text-white" />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-white/15 bg-[#120b1f]/50 p-6 backdrop-blur-sm"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#a855f7]/20 text-lg">
                {group.icon === "code" ? (
                  <span className="text-[#c084fc]">{"</>"}</span>
                ) : (
                  <span>{group.icon}</span>
                )}
              </div>

              <h3 className="font-display mb-6 text-xl font-bold text-white">
                {group.title}
              </h3>

              <div className="flex flex-col gap-5">
                {group.items.map((item) => (
                  <SkillBar key={item.name} {...item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}