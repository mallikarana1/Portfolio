import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import Photo from "@/images/Photo.jpeg";

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-glow flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <div className="animate-float avatar-ring mb-10 h-44 w-44 overflow-hidden rounded-full aspect-square md:h-52 md:w-52">
        <Image
          src={Photo}
          alt="Photo of Mallika"
          width={208}
          height={208}
          className="h-full w-full rounded-full object-cover"
          priority
        />
      </div>

      <h1 className="font-display text-[3.5rem] font-bold tracking-tight text-white leading-[0.95] sm:text-[4.5rem] md:text-[5.8rem]">
        Hi, I&apos;m <span className="text-[#c084fc]">Mallika</span>
      </h1>

      <p className="font-display mt-5 text-xl font-semibold text-white/90 sm:text-2xl md:text-3xl">
        I&apos;m a QA Engineer &amp; Data Analyst
      </p>

      <p className="mt-4 max-w-xl font-body text-base text-white/60 sm:text-lg">
        Bridging Quality Assurance with Data-Driven Insights
      </p>

      {/* floating scroll-hint arrow, sits above the button row */}
      <div className="relative mt-10 w-full flex justify-center">
        <ArrowDown
          size={22}
          className="absolute -top-8 text-[#a855f7] animate-bounce"
          aria-hidden
        />

        <div className="flex flex-wrap items-center justify-center gap-6">
          <a
            href="#work"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#a855f7] to-[#c084fc] px-10 py-4 text-sm font-semibold text-white shadow-[0_20px_80px_rgba(168,85,247,0.22)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_110px_rgba(168,85,247,0.28)]"
          >
            View My Work
          </a>
          <a
            href="/cv/Mallika-CV.pdf"
            download
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#a855f7]/60 bg-transparent px-10 py-4 text-sm font-semibold text-[#c084fc] transition duration-300 hover:-translate-y-0.5 hover:bg-[#a855f7]/10"
          >
            <Download size={16} /> Download CV
          </a>
        </div>
      </div>
    </section>
  );
}