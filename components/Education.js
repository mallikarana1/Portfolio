import { GraduationCap, Award } from "lucide-react";

const ACADEMICS = [
  {
    status: "In Progress",
    degree: "Bachelor's Degree in Computer Science",
    institution: "Herald College Kathmandu",
    affiliation: "University of Wolverhampton",
    period: "In Progress",
    coursework: [
      "Software Development",
      "Software Testing",
      "Data Analysis",
      "Project Management",
      "Game Development",
      "Computer Networks",
    ],
  },
  {
    degree: "+2 Science – NEB",
    institution: "Trinity International College",
    period: "2021 - 2023",
    gpa: "GPA: 3.6",
  },
];

const LEADERSHIP = [
  {
    role: "President",
    org: "Trinity Social Service Society",
    period: "2022 - 2023",
    points: [
      "Led college-wide community events (blood donation drives, awareness campaigns)",
      "Coordinated logistics and cross-team communication",
      "Managed stakeholder relationships",
    ],
  },
  {
    role: "Secretary General",
    org: "Model United Nations",
    period: "2023",
    points: [
      "Coordinated between administration and delegates",
      "Managed resources and event materials",
      "Produced documentation under tight deadlines",
    ],
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden px-6 py-24 md:px-16 lg:pl-32"
    >
      {/* ambient glows, matching About/Skills/Projects */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#a855f7]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#7c3aed]/15 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* heading badge, same treatment as About/Skills/Projects */}
        <div className="mb-14 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#a855f7] px-6 py-2.5 shadow-[0_10px_40px_rgba(168,85,247,0.35)]">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Education &amp; Leadership
          </h2>
          <GraduationCap size={20} className="text-white" />
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Academic Background */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <GraduationCap size={20} className="text-white" />
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                Academic Background
              </h3>
            </div>

            <div className="relative flex flex-col gap-6 border-l border-white/10 pl-6">
              {ACADEMICS.map((item) => (
                <div key={item.degree} className="relative">
                  {/* timeline node */}
                  <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#c084fc] shadow-[0_0_10px_rgba(192,132,252,0.8)]" />

                  <div className="rounded-2xl border border-white/10 bg-[#120b1f]/70 p-6 backdrop-blur-sm">
                    {item.status && (
                      <span className="mb-3 inline-block rounded-full bg-[#a855f7]/25 px-3 py-1 text-[10px] font-semibold text-[#c084fc]">
                        {item.status}
                      </span>
                    )}
                    <h4 className="font-display text-base font-bold text-white">
                      {item.degree}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-white/80">
                      {item.institution}
                    </p>
                    {item.affiliation && (
                      <p className="text-xs text-white/60">{item.affiliation}</p>
                    )}
                    <p className="mt-1 text-xs text-white/60">
                      {item.period}
                      {item.gpa && <span className="ml-3 text-white/80">{item.gpa}</span>}
                    </p>

                    {item.coursework && (
                      <div className="mt-4">
                        <p className="mb-2 text-xs text-white/60">Relevant Coursework:</p>
                        <div className="flex flex-wrap gap-2">
                          {item.coursework.map((course) => (
                            <span
                              key={course}
                              className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership Experience */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <Award size={20} className="text-white" />
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                Leadership Experience
              </h3>
            </div>

            <div className="relative flex flex-col gap-6 border-l border-white/10 pl-6">
              {LEADERSHIP.map((item) => (
                <div key={item.role} className="relative">
                  <span className="absolute -left-[29px] top-1.5 flex h-6 w-6 -translate-x-[6.5px] items-center justify-center rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#a855f7] shadow-[0_0_10px_rgba(168,85,247,0.6)]">
                    <Award size={12} className="text-white" />
                  </span>

                  <div className="rounded-2xl border border-white/10 bg-[#120b1f]/70 p-6 backdrop-blur-sm">
                    <h4 className="font-display text-base font-bold text-white">
                      {item.role}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-white/80">
                      {item.org}
                    </p>
                    <p className="mb-3 text-xs text-white/60">{item.period}</p>

                    <ul className="flex flex-col gap-1.5">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs text-white/70"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/80" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}