"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useResume } from "./ResumeContext";
import { contact, education, headline, jobs, leadership, skills } from "@/lib/resumeData";

const ease = [0.22, 1, 0.36, 1] as const;

const experience = jobs.map((job) => ({ title: job.org, role: job.role, period: job.period, summary: job.summary, bullets: job.bullets }));

export default function ResumeModal() {
  const { open, setOpen } = useResume();

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, setOpen]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px]"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.4, ease }}
              className="relative w-full max-w-3xl max-h-[90vh] bg-white border border-black/[0.08] overflow-y-auto pointer-events-auto shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Accent top line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent" />

              {/* Sticky header */}
              <div className="sticky top-0 z-10 flex items-center justify-between px-8 py-5 bg-white/95 backdrop-blur-sm border-b border-black/[0.07]">
                <span className="text-[11px] tracking-[0.22em] uppercase text-[#7a7068] font-semibold">
                  Resume
                </span>
                <div className="flex items-center gap-5">
                  <a
                    href="/avery-romain-resume.pdf"
                    download
                    className="group flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase text-[#7a7068] hover:text-accent transition-colors duration-200 font-medium"
                  >
                    Download PDF
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="group-hover:translate-y-0.5 transition-transform duration-200">
                      <path d="M5 1v5.5M2.5 4.5L5 7l2.5-2.5M1 9h8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                  <button
                    onClick={() => setOpen(false)}
                    className="text-[#b0a898] hover:text-[#0a0a0a] transition-colors duration-200 cursor-pointer p-1"
                    aria-label="Close"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="px-8 py-10 space-y-12">

                {/* Header */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease, delay: 0.15 }}
                >
                  <h1 className="text-4xl sm:text-5xl font-black text-[#0a0a0a] tracking-tight mb-3">
                    Avery Romain
                  </h1>
                  <p className="text-base text-accent font-semibold mb-5">
                    {headline}
                  </p>
                  <p className="text-xs text-[#7a7068] mb-3 tracking-wide">
                    Amherst College · Class of 2027 · Political Science & Black Studies · {contact.location}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-[#7a7068] flex-wrap">
                    <a href="mailto:averyromain5@gmail.com" className="hover:text-accent transition-colors duration-200">
                      averyromain5@gmail.com
                    </a>
                    <span className="text-[#d6d0c8]">·</span>
                    <a href={`https://${contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors duration-200">
                      {contact.linkedin}
                    </a>
                    <span className="text-[#d6d0c8]">·</span>
                    <a href={`https://${contact.github}`} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors duration-200">
                      {contact.github}
                    </a>
                  </div>
                </motion.div>

                {/* Education */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease, delay: 0.2 }}
                >
                  <SectionLabel>Education</SectionLabel>
                  <div className="flex items-start justify-between gap-6 flex-wrap">
                    <div>
                      <h3 className="text-sm font-bold text-[#0a0a0a] mb-1">Amherst College</h3>
                      <p className="text-xs text-[#7a7068] mb-3">{education.degree}</p>
                      <ul className="space-y-1.5">
                        <BulletPoint>Division III Football — Student Athlete</BulletPoint>
                        <BulletPoint>Alumni Outreach · Amherst Black Business Club</BulletPoint>
                      </ul>
                    </div>
                    <span className="text-xs text-[#b0a898] shrink-0">Amherst, MA</span>
                  </div>
                </motion.div>

                {/* Experience */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease, delay: 0.25 }}
                >
                  <SectionLabel>Experience</SectionLabel>
                  <div className="space-y-8">
                    {experience.map((item, i) => (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease, delay: 0.3 + i * 0.06 }}
                      >
                        <div className="flex items-start justify-between gap-4 mb-1 flex-wrap">
                          <div className="flex items-baseline gap-3">
                            <h3 className="text-sm font-bold text-[#0a0a0a]">{item.title}</h3>
                            <span className="text-xs text-[#7a7068]">{item.role}</span>
                          </div>
                          <span className="text-xs text-[#b0a898] font-mono shrink-0">{item.period}</span>
                        </div>
                        <p className="text-xs text-accent font-semibold mb-3">{item.summary}</p>
                        <ul className="space-y-1.5">
                          {item.bullets.map((b) => (
                            <BulletPoint key={b}>{b}</BulletPoint>
                          ))}
                        </ul>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Volunteer */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease, delay: 0.5 }}
                >
                  <SectionLabel>Leadership</SectionLabel>
                  <div className="space-y-4">
                    {leadership.map((item) => (
                      <div key={item.org}>
                        <div className="flex items-baseline justify-between gap-4 mb-1 flex-wrap">
                          <h3 className="text-sm font-bold text-[#0a0a0a]">{item.org}</h3>
                          {item.location && <span className="text-xs text-[#b0a898] font-mono shrink-0">{item.location}</span>}
                        </div>
                        <ul className="space-y-1.5">
                          {item.bullets.map((b) => <BulletPoint key={b}>{b}</BulletPoint>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Skills */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease, delay: 0.55 }}
                >
                  <SectionLabel>Skills</SectionLabel>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {skills.map((s) => (
                      <div key={s.label}>
                        <p className="text-[11px] tracking-[0.18em] uppercase text-[#7a7068] font-semibold mb-2">{s.label}</p>
                        <p className="text-xs text-[#5a5450] leading-relaxed">{s.items}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Footer CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease, delay: 0.6 }}
                  className="pt-2 border-t border-black/[0.07] flex items-center justify-between flex-wrap gap-4"
                >
                  <p className="text-xs text-[#b0a898]">One-page PDF, same as the version on <a href="/resume" className="underline hover:text-accent">/resume</a>.</p>
                  <a
                    href="/avery-romain-resume.pdf"
                    download
                    className="group inline-flex items-center gap-3 px-5 py-2.5 bg-[#0a0a0a] text-white text-xs font-bold tracking-wide hover:bg-accent transition-colors duration-200"
                  >
                    Download Resume (PDF)
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" className="group-hover:translate-y-0.5 transition-transform duration-200">
                      <path d="M5.5 1v6M2.5 5l3 3 3-3M1 10h9" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-4 h-[2px] bg-accent rounded-full" />
      <span className="text-[11px] tracking-[0.22em] uppercase text-[#7a7068] font-semibold">
        {children}
      </span>
      <div className="flex-1 h-px bg-black/[0.06]" />
    </div>
  );
}

function BulletPoint({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2.5 text-xs text-[#5a5450] leading-relaxed list-none">
      <span className="text-[#b0a898] mt-1 shrink-0">—</span>
      {children}
    </li>
  );
}
