import type { FormatContent } from "@/content/types";
import { about } from "@/content/pages";
import { SplitHeading } from "@/components/ui/SplitHeading";

/*
  Slides up over the hero (starts 50svh early, see Intro.tsx).
  Centred headline and intro, then the three Globus pillars (Vision, Precision, Legacy, from the About page),
  leading straight into the projects (ProjectStack.tsx).
*/
export function Format({ content: format }: { content: FormatContent }) {
  return (
    <section id="landmarks" className="relative z-10 -mt-[50svh] bg-white pt-[100px] pb-[60px] md:pt-[100px] md:pb-[100px]">
      <SplitHeading parts={format.heading} />

      <p className="mx-auto mt-6 max-w-[760px] px-5 text-center text-[17px] leading-[26px] text-[#444] md:mt-10 md:text-[22px] md:leading-[33px]">
        {format.intro}
      </p>

      <ul className="mt-[60px] grid grid-cols-1 gap-5 px-5 md:mt-[60px] md:grid-cols-3">
        {about.philosophy.pillars.map((pillar) => (
          <li key={pillar.name} className="border-t border-black/10 pt-5 text-center md:px-5">
            <h3 className="text-h2">{pillar.name}</h3>
            <p className="text-copy mx-auto mt-3 max-w-[380px] text-[#555] md:text-grey">{pillar.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
