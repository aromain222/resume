"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useState } from "react";
import SectionHeading from "./SectionHeading";

const HobbyGame = dynamic(() => import("./world/HobbyGame"), {
  loading: () => <p role="status">Opening the kitchen…</p>,
});

const dishes = [
  ["Jerk chicken", ".........ww.","..bbb...ww..",".brrrb.w....","bbrbrbb.....","brbrbrb.....",".brbrb......","..bbb......."],
  ["Curry chicken", "....g..g....","..wwgwygyy..",".wwwyyoyroy.","byyyoyyyyoyb",".bwwwwwwwwb.","..bssssssb..","...bbbbbb..."],
  ["Steak", "....bbbbbb..","..bbrrrrrrb.",".brrbrrbrrrb","brrbryybrrrb","brrbrrbrrrb.",".brrrbrrbb..","..bbbbbb...."],
] as const;
const colors: Record<string,string> = {
  w:"#fff4cb", g:"#92c76e", b:"#61303a", r:"#da6841", y:"#ffc352", o:"#d47820", s:"#94c5cd",
};

function Dish({ rows }: { rows: readonly string[] }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 7" className="w-12 shrink-0" shapeRendering="crispEdges">
      {rows.flatMap((row, y) => [...row].map((cell, x) => cell === "." ? null :
        <rect key={y*12+x} x={x} y={y} width="1" height="1" fill={colors[cell]} />
      ))}
    </svg>
  );
}

export default function About() {
  const [cooking, setCooking] = useState(false);
  const [miniature, setMiniature] = useState(false);
  return (
    <section id="about" aria-label="About" className="mx-auto max-w-[1360px] px-5 py-16 sm:px-10 lg:px-16">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <SectionHeading>About</SectionHeading>
        <button type="button" className="cursor-pointer font-mono text-sm underline underline-offset-4"
          onClick={() => setMiniature(!miniature)}>
          {miniature ? "View pixel art" : "View Blender model"}
        </button>
      </div>
      <div className="border-4 border-[#26203c] bg-[#26203c] shadow-[6px_6px_0_#b3a3bb]">
        <div className="overflow-x-auto" tabIndex={miniature ? undefined : 0} role="region" aria-label="Avery’s interests">
          <Image src={miniature ? "/images/about-courtyard.webp" : "/images/about-pixel.webp"}
            width={miniature ? 960 : 2172} height={miniature ? 540 : 724}
            className={miniature ? "block w-full" : "block w-full min-w-[720px] max-w-none"}
            alt={miniature ? "A miniature court, gym and desk around a brick maple tree." : "Itachi, Killer Bee and Infernape at a sunset basketball court beside a bonsai, controller and football."} />
        </div>
        {!miniature && <p className="px-4 pt-3 font-mono text-xs text-[#ffd690] min-[768px]:hidden">Scroll across the court →</p>}
        <div className="grid gap-8 p-5 text-[#fff1d9] sm:p-8 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
          <div className="max-w-[56ch] space-y-4 text-[16px] leading-relaxed">
            <h3 className="font-mono text-xl font-bold text-[#ffd690]">Avery Romain</h3>
            <p>I&rsquo;m from San Mateo, California. I play D-line at Amherst, where I study political science and Black studies.</p>
            <p>I think I get held on every play. I built TrenchVision to see if AI would disagree.</p>
            <p>If you&rsquo;re wondering who made the cut for the pixel art, that&rsquo;s Itachi, Killer Bee, and Infernape. I squeezed in the LEGO bonsai and the 911, too.</p>
          </div>
          <div className="border-t-2 border-dashed border-[#76668e] pt-5 lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-8">
            <h3 className="font-mono text-xl font-bold text-[#ffd690]">Avery&rsquo;s kitchen</h3>
            <p className="mt-2">If I&rsquo;m cooking, it&rsquo;s probably one of these.</p>
            <ul className="my-4 space-y-3 font-mono text-sm">
              {dishes.map(([name,...rows]) => (
                <li key={name} className="flex items-center gap-4"><Dish rows={rows} />{name}</li>
              ))}
            </ul>
            <button type="button" aria-expanded={cooking} aria-controls="about-kitchen"
              onClick={() => setCooking(!cooking)}
              className="cursor-pointer bg-[#ffd690] px-4 py-3 font-mono text-sm font-bold text-[#26203c] shadow-[3px_3px_0_#c35851] hover:bg-[#fff1d9]">
              {cooking ? "Close kitchen" : "▶ Play cooking game"}
            </button>
            <div id="about-kitchen">
              {cooking && <div className="mt-5 bg-stage px-4 pb-5"><HobbyGame game="cooking" reducedMotion /></div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
