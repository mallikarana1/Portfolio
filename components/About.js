import { Sparkles, Target, TrendingUp } from "lucide-react";

const STATS = [
  { value: "3+", label: "YEARS OF STUDY" },
  { value: "8+", label: "PROJECTS COMPLETED" },
  { value: "15+", label: "TECHNOLOGIES" },
  { value: "200+", label: "TEST CASES" },
];

const PHILOSOPHY = [
  "Testing isn't just about finding bugs — it's about ensuring excellence in every line of code.",
  "Data tells stories that transform decisions into meaningful impact.",
  "Quality and insights are not destinations, they're continuous journeys.",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-12 md:px-12 lg:px-20 lg:py-14"
    >
      {/* ambient corner glows, styled after the reference but kept in-palette */}
      <div className="pointer-events-none absolute -top-20 -right-20 h-80 w-80 rounded-full bg-[#a855f7]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-[#7c3aed]/15 blur-[110px]" />

      <div className="relative mx-auto max-w-4xl">
        {/* heading badge, pill-style like the reference */}
        <div className="mb-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#a855f7] px-6 py-2.5 shadow-[0_10px_40px_rgba(168,85,247,0.35)]">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            About Me
          </h2>
          <Sparkles size={20} className="text-white" />
        </div>

        <p className="font-body text-sm leading-7 text-white/70 sm:text-base">
          Computer Science undergraduate with dual expertise in Quality
          Assurance and Data Analytics. I bring a unique perspective by
          combining rigorous testing methodologies with analytical insights
          to deliver robust, data-informed solutions. From validating
          software quality to uncovering patterns in complex datasets, I
          thrive at the intersection of precision and discovery.
        </p>

        {/* stats grid */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STATS.map(({ value, label }) => (
            <div
              key={label}
              className="rounded-2xl border border-white/10 bg-[#120b1f]/70 px-5 py-6 text-center backdrop-blur-sm sm:text-left"
            >
              <p className="font-display text-3xl font-bold text-white sm:text-4xl">
                {value}
              </p>
              <p className="mt-1 text-xs font-medium tracking-wide text-white/80">
                {label}
              </p>
            </div>
          ))}
        </div>

        {/* philosophy */}
        <div className="mt-12">
          <div className="mb-5 flex items-center gap-3">
            <Target size={22} className="text-white" />
            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
              My Philosophy
            </h3>
          </div>

          <div className="flex flex-col gap-3">
            {PHILOSOPHY.map((quote) => (
              <div
                key={quote}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#120b1f]/70 px-6 py-5 backdrop-blur-sm"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#a855f7]/20">
                  <TrendingUp size={16} className="text-[#c084fc]" />
                </span>
                <p className="text-sm text-white/80 sm:text-base">{quote}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}