"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { sendContactMessage } from "@/lib/api";

const CONTACT_INFO = [
  { icon: Mail, label: "Email", value: "mallikarana10@gmail.com" },
  { icon: Phone, label: "Phone", value: "+977 9823111502" },
  { icon: MapPin, label: "Location", value: "Kathmandu, Nepal" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendContactMessage(form);
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-24 md:px-16 lg:pl-32"
    >
      {/* ambient glows, matching About/Skills/Projects/Education */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#a855f7]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#7c3aed]/15 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* heading badge, same treatment as the rest of the page */}
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#a855f7] px-6 py-2.5 shadow-[0_10px_40px_rgba(168,85,247,0.35)]">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Let&apos;s Connect
          </h2>
          <Send size={20} className="text-white" />
        </div>

        {/* availability pulse — small creative flourish */}
        <div className="mb-10 flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34d399]" />
          </span>
          <span className="text-xs font-medium text-white/50">
            Currently open to new opportunities
          </span>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* left: intro + info cards */}
          <div>
            <p className="mb-8 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
              I&apos;m always interested in hearing about new opportunities,
              collaborations, or just a friendly chat about tech.
            </p>

            <div className="flex flex-col gap-4">
              {CONTACT_INFO.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#120b1f]/70 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-[#a855f7]/40"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#a855f7] shadow-[0_8px_20px_rgba(168,85,247,0.35)] transition-transform duration-300 group-hover:scale-110">
                    <Icon size={18} className="text-white" />
                  </span>
                  <div>
                    <p className="text-xs text-white">{label}</p>
                    <p className="text-sm font-semibold text-white">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* right: form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#120b1f]/70 p-6 backdrop-blur-sm sm:p-8"
          >
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-semibold text-white">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full rounded-xl border border-white/10 bg-[#0a0612] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-[#a855f7]"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-white">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                className="w-full rounded-xl border border-white/10 bg-[#0a0612] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-[#a855f7]"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-semibold text-white">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project or just say hi..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#0a0612] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-[#a855f7]"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#a855f7] to-[#c084fc] py-3.5 text-sm font-semibold text-white shadow-[0_10px_40px_rgba(168,85,247,0.35)] transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
              <Send size={16} />
            </button>

            {status === "sent" && (
              <p className="flex items-center gap-2 text-sm text-[#34d399]">
                <CheckCircle2 size={16} /> Message sent — I&apos;ll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="flex items-center gap-2 text-sm text-red-400">
                <AlertCircle size={16} /> Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}