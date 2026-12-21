import Link from "next/link";
import PrintButton from "./PrintButton";
import { contact, education, jobs, leadership, resumeProjects, skills } from "@/lib/resumeData";

export const metadata = {
  title: "Resume — Avery Romain",
  description:
    "Resume of Avery Romain, Amherst College '27: AI solutions at Murj, private equity at Caprae Capital, and AI tools for finance and football.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <>
      <style>{`
        @media print {
          .no-print { display: none !important; }
          html, body { background: white !important; -webkit-print-color-adjust: exact; }
          @page { margin: 0.35in 0.55in; size: letter; }
          .resume-body { min-height: auto !important; padding: 0 !important; max-width: none !important; font-size: 10px !important; line-height: 1.22 !important; }
          .resume-body li, .resume-body p, .resume-body span { font-size: 10px !important; line-height: 1.22 !important; }
          .resume-body ul > * + * { margin-top: 0 !important; }
          .resume-body .space-y-1 > * + * { margin-top: 1px !important; }
          .resume-body h1 { font-size: 18px !important; }
          .resume-body h2 { font-size: 11px !important; margin-bottom: 4px !important; }
          .resume-body .mb-3 { margin-bottom: 4px !important; }
          .resume-body .mb-4 { margin-bottom: 6px !important; }
          .resume-body hr { margin-bottom: 6px !important; }
          .resume-body ul { margin-top: 2px !important; }
          .resume-body li { margin-top: 0 !important; }
        }
      `}</style>

      {/* Screen-only controls */}
      <div className="no-print fixed top-4 right-4 z-50 flex items-center gap-3">
        <Link
          href="/"
          className="px-4 py-2 bg-zinc-900 text-zinc-500 text-xs tracking-[0.15em] uppercase border border-white/10 hover:text-zinc-300 transition-colors duration-200"
        >
          ← Back
        </Link>
        <PrintButton />
      </div>

      {/* Resume body */}
      <div className="resume-body max-w-[780px] mx-auto px-10 py-14 bg-white text-black min-h-screen text-[13px] leading-snug font-sans">

        {/* Header */}
        <div className="text-center mb-4">
          <h1 className="text-[22px] font-bold tracking-wide uppercase mb-1">
            {contact.name}
          </h1>
          <p className="text-[12px] text-gray-600">
            {contact.location} &nbsp;|&nbsp;{" "}
            <a href={`mailto:${contact.email}`} className="text-black">{contact.email}</a> &nbsp;|&nbsp;{" "}
            <a href={`https://${contact.linkedin}`} className="text-black">{contact.linkedin}</a> &nbsp;|&nbsp;{" "}
            <a href={`https://${contact.github}`} className="text-black">{contact.github}</a> &nbsp;|&nbsp;{" "}
            <a href={`https://${contact.site}`} className="text-black">{contact.site}</a>
          </p>
        </div>

        <hr className="border-black mb-3" />

        <Section title="Experience">
          {jobs.map((job) => (
            <Job key={job.org} org={job.org} role={job.role} location={job.location} period={job.period} bullets={job.bullets} />
          ))}
        </Section>

        <Section title="Projects">
          {resumeProjects.map((project) => (
            <Project key={project.title} title={project.title} bullets={project.bullets} />
          ))}
        </Section>

        <Section title="Leadership">
          {leadership.map((item) => (
            <Job key={item.org} org={item.org} role="" location={item.location ?? ""} period="" bullets={item.bullets} />
          ))}
        </Section>

        <Section title="Education">
          <div className="flex justify-between items-start mb-0.5">
            <span className="font-bold">{education.school}</span>
            <span className="text-gray-600">{education.location}</span>
          </div>
          <p className="text-gray-600 italic mb-1">{education.degree}</p>
        </Section>

        <Section title="Skills">
          <div className="text-[12.5px] leading-relaxed space-y-1">
            {skills.map((skill) => (
              <p key={skill.label}>
                <span className="font-bold">{skill.label}:</span> {skill.items}
              </p>
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-4">
      <h2 className="text-[13.5px] font-bold uppercase border-b border-black pb-0.5 mb-2 tracking-wide">
        {title}
      </h2>
      {children}
    </div>
  );
}

function Job({
  org,
  role,
  location,
  period,
  bullets,
}: {
  org: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
}) {
  return (
    <div className="mb-3">
      <div className="flex justify-between items-baseline">
        <span className="font-bold">{org}</span>
        {location && <span className="text-gray-600 text-[12px]">{location}</span>}
      </div>
      {(role || period) && (
        <div className="flex justify-between items-baseline">
          {role && <span className="italic text-[12px]">{role}</span>}
          {period && <span className="text-[12px] text-gray-600">{period}</span>}
        </div>
      )}
      <ul className="mt-1 space-y-0.5">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-2 text-[12.5px]">
            <span className="mt-[3px] shrink-0">●</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Project({
  title,
  note,
  bullets,
}: {
  title: string;
  note?: string;
  bullets: string[];
}) {
  return (
    <div className="mb-3">
      <p className="font-bold text-[12.5px]">
        {title}
        {note && <span className="font-normal italic text-gray-600"> — {note}</span>}
      </p>
      <ul className="mt-1 space-y-0.5">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-2 text-[12.5px]">
            <span className="mt-[3px] shrink-0">●</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
