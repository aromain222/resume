"use client";

import Image from "next/image";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { useState } from "react";
import { bio } from "@/lib/portfolioData";

export default function About() {
  const [illustration, setIllustration] = useState(false);
  return (
    <section
      id="about"
      aria-label="About"
      className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10 lg:px-16 lg:py-28"
    >
      <div className="mb-10">
        <SectionHeading>About</SectionHeading>
      </div>

      <Reveal variant="fade" className="max-w-[60ch]">
        {bio.map((paragraph) => (
          <p key={paragraph} className="text-base leading-[1.7] text-bone-soft sm:text-lg">
            {paragraph}
          </p>
        ))}
        <p className="mt-6 text-base leading-[1.7] text-bone-soft sm:text-lg">
          Outside of the apps and the film room, this is what I&rsquo;m into.
        </p>
      </Reveal>

      <Reveal variant="fade" delay={0.1} className="mt-10 max-w-[1180px]">
        <div role="group" aria-label="Artwork style" className="mb-4 flex gap-2">
          {["Diorama", "Illustration"].map((style, index) => (
            <button
              key={style}
              type="button"
              aria-pressed={illustration === (index === 1)}
              onClick={() => setIllustration(index === 1)}
              className="cursor-pointer rounded-full border border-line px-4 py-2 text-sm text-bone hover:border-maroon aria-pressed:bg-bone aria-pressed:text-stage"
            >
              {style}
            </button>
          ))}
        </div>
        <div
          className="overflow-x-auto border border-line focus-visible:outline-2 focus-visible:outline-maroon"
          role="region"
          aria-label="Interests panorama"
          tabIndex={illustration ? 0 : undefined}
        >
          <Image
            src={illustration ? "/images/about-interests.webp" : "/images/about-courtyard.webp"}
            width={illustration ? 2172 : 960}
            height={illustration ? 724 : 540}
            className={illustration ? "block h-auto w-full min-w-[780px] max-w-none" : "block h-auto w-full"}
            alt={illustration
              ? "Itachi, Killer Bee and Infernape beside a sunset basketball court, with a home gym, brick bonsai, model Porsche, controller and football."
              : "A miniature basketball court, weight room and gaming desk surround a red LEGO maple. A football helmet sits on the bench and a white brick-built sports car sits above the desk."}
          />
        </div>
        {illustration && (
          <p className="mt-2 text-xs text-bone-soft min-[828px]:hidden">
            Scroll sideways to see the full illustration →
          </p>
        )}
      </Reveal>
    </section>
  );
}
