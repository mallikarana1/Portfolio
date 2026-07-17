"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Home, User, Code2, Briefcase, GraduationCap, Mail } from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home", icon: Home },
  { id: "about", label: "About", href: "#about", icon: User },
  { id: "skills", label: "Skills", href: "#skills", icon: Code2 },
  { id: "work", label: "Work", href: "#work", icon: Briefcase },
  { id: "education", label: "Education", href: "#education", icon: GraduationCap },
  { id: "contact", label: "Contact", href: "#contact", icon: Mail },
];

export default function Sidebar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;

    let frame = 0;
    const updateActive = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const nearest = sections
          .map((section) => ({
            id: section.id,
            distance: Math.abs(section.getBoundingClientRect().top),
            top: section.getBoundingClientRect().top,
          }))
          .filter((entry) => entry.top <= window.innerHeight * 0.5)
          .sort((a, b) => a.distance - b.distance)[0];

        if (nearest) {
          setActive(nearest.id);
        }

        frame = 0;
      });
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);

    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <motion.nav
      initial={{ x: -60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.3 }}
      aria-label="Section navigation"
      className="fixed left-6 top-1/2 z-50 hidden -translate-y-1/2 md:flex"
    >
      <div className="relative">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-accent/25 to-purple-500/10 blur-xl" />

        <ul className="relative flex flex-col items-center justify-center gap-3 rounded-full border border-accent/30 bg-[#0e0818]/80 px-3 py-8 backdrop-blur-xl">
          {NAV_ITEMS.map(({ id, label, href, icon: Icon }) => {
            const isActive = active === id;
            return (
              <li key={id} className="relative">
                <motion.a
                  href={href}
                  onClick={() => setActive(id)}
                  aria-current={isActive ? "page" : undefined}
                  title={label}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative flex h-11 w-11 items-center justify-center rounded-full"
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 rounded-full bg-accent shadow-[0_0_20px_rgba(168,85,247,0.8)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}

                  <Icon
                    size={20}
                    strokeWidth={1.75}
                    className={`relative transition-colors ${
                      isActive ? "text-white" : "text-white/40 group-hover:text-white/80"
                    }`}
                  />

                  <span className="pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#1a1226] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
                    {label}
                  </span>
                </motion.a>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.nav>
  );
}