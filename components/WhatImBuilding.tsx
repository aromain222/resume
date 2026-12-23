"use client";

import Image from "next/image";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import ModelExample from "./ModelExample";
import { projects, type Project } from "@/lib/portfolioData";

function StatusMark({ status }: { status: Project["status"] }) {
  const live = status === "Live";
  return (
    <span className={`type-label text-[10px] ${live ? "text-bone" : "text-bone-faint"}`}>
      {status}
    </span>
  );
}

function Shot({ project, priority }: { project: Project; priority?: boolean }) {
  if (project.title === "Financial Modeling Engine") return <ModelExample />;
  if (project.video) return (
    <video controls playsInline preload="none" poster={project.image} src={project.video}
      aria-label={project.title + " demo"} className="block aspect-[16/10] w-full border border-line bg-black object-contain" />
  );
  if (!project.image) {
    /* No public URL to screenshot: the panel states that plainly instead of faking a preview. */
    return (
      <div className="relative flex aspect-[16/10] items-end overflow-hidden border border-line bg-stage-raised p-8">
        <div className="absolute inset-0 opacity-[0.07]">
          <div className="grid h-full grid-cols-6 grid-rows-4">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="border-b border-r border-bone" />
            ))}
          </div>
        </div>
        <p className="type-display relative max-w-[16ch] text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[0.95] text-bone-faint">
          {project.placeholderTag ?? project.category}
        </p>
      </div>
    );
  }

  return (
    <Reveal
      variant="wipe"
      className="relative aspect-[16/10] overflow-hidden border border-line bg-stage-raised"
    >
      <Image
        src={project.image}
        alt={project.alt ?? ""}
        fill
        sizes="(max-width: 1024px) 100vw, 60vw"
        priority={priority}
        className="object-cover object-top transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
      />

    </Reveal>
  );
}

function ProjectMeta({ project, large }: { project: Project; large?: boolean }) {
  return (
    <div className={large ? "" : "mt-5"}>
      <div className="flex items-start justify-between gap-6">
        <h3
          className={`type-display text-bone transition-colors duration-200 group-hover:text-maroon ${
            large ? "text-[clamp(2rem,4vw,3.25rem)]" : "text-[clamp(1.6rem,2.4vw,2.1rem)]"
          }`}
        >
          {project.title}
        </h3>
        {project.url && !project.video && (
          <span
            aria-hidden
            className="mt-1 shrink-0 text-lg text-bone-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon"
          >
            ↗
          </span>
        )}
      </div>
      <p
        className={`mt-2 font-medium text-bone-soft ${
          large ? "max-w-[46ch] text-[15px] leading-[1.7]" : "text-[14px] leading-[1.6]"
        }`}
      >
        {large ? project.description : project.tagline}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-3">
        <StatusMark status={project.status} />
        <span className="type-label text-[10px] text-bone-faint">{project.category}</span>
        <span className="type-label text-[10px] text-maroon">{project.proof}</span>
      </div>
    </div>
  );
}

function ProjectBlock({
  project,
  large,
  priority,
}: {
  project: Project;
  large?: boolean;
  priority?: boolean;
}) {
  const inner = large ? (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
      <Shot project={project} priority={priority} />
      <ProjectMeta project={project} large />
    </div>
  ) : (
    <div>
      <Shot project={project} />
      <ProjectMeta project={project} />
    </div>
  );

  if (project.video) return (
    <div className="group block">
      {inner}
      {project.url && <a className="stage-link mt-3 inline-block text-sm text-maroon" href={project.url} target="_blank" rel="noopener noreferrer">Open {project.title} ↗</a>}
    </div>
  );
  if (!project.url) {
    return <div className="group block">{inner}</div>;
  }

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      {inner}
    </a>
  );
}

export default function WhatImBuilding() {
  const [lead, ...rest] = projects;

  return (
    <section
      id="work"
      aria-label="Selected work"
      className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10 lg:px-16 lg:py-28"
    >
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading>The work</SectionHeading>
        <p className="max-w-[34ch] pb-2 text-[14px] leading-[1.6] text-bone-soft">
          Things I&rsquo;ve built across football, finance, and data. Three are live
          for you to try; two are private demos I can walk you through.
        </p>
      </div>

      <div className="mb-20 grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
        <video
          className="aspect-video w-full border border-line bg-stage-raised"
          controls
          playsInline
          preload="metadata"
          poster="/work/trenchvision-poster.jpg"
          aria-label="TrenchVision football film review demo"
          src="/work/trenchvision-demo.mp4"
        >
          Your browser does not support embedded video. <a href="/work/trenchvision-demo.mp4">Download the demo</a>.
        </video>
        <div>
          <p className="type-label text-[10px] text-maroon">FOOTBALL · COMPUTER VISION · IN PROGRESS</p>
          <h3 className="type-display mt-4 text-[clamp(2rem,4vw,3.25rem)] text-bone">TrenchVision</h3>
          <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.7] text-bone-soft">
            A film-review tool for offensive holding. It tracks every lineman&rsquo;s
            skeleton on game film or a live broadcast, about 15 frames a second on a
            laptop, then measures hand placement, contact, and whether a defender gets
            pulled off his path. When the pattern looks like a hold, it flags the
            blocker and explains why, so a coach knows exactly where to look.
          </p>
          <p className="mt-4 max-w-[46ch] text-[13px] leading-[1.7] text-bone-faint">
            Early research, not a referee: the flags aren&rsquo;t reliable enough for
            real calls yet, and I&rsquo;m building a coach-reviewed dataset to measure
            accuracy. This demo shows selected plays, reviewed offline, with player
            tags and close-ups added for viewing. Built with pose estimation, OpenCV,
            and Python, plus an AI model that reviews flagged clips.
          </p>
        </div>
      </div>

      <ProjectBlock project={lead} large priority />

      <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
        {rest.map((project) => (
          <ProjectBlock key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
