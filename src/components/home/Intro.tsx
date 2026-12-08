"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import type { IntroContent } from "@/content/types";
import { LoopVideo } from "@/components/ui/LoopVideo";

/*
  Hero: a full-screen loop of two slowly twisting fin towers,
  the headline in the open space between the towers and a short label under it.
  It holds still for half a screen while "A legacy of landmarks" slides up over it
  (Format.tsx starts 50svh early), darkening slightly as it is covered.
*/
export function Intro({ content: intro }: { content: IntroContent }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const shade = useTransform(scrollYProgress, [0, 1], [0, 0.45]);

  return (
    <section ref={sectionRef} className="relative h-[150svh]">
      <div className="sticky top-0 h-svh overflow-hidden bg-[#e2e2e2]">
        <LoopVideo name="/brand/hero-towers" eager className="size-full" />

        {/* Headline in capitals, with the one-line label under it, centred on the screen together */}
        <div className="absolute inset-x-5 top-1/2 flex -translate-y-1/2 flex-col items-center gap-5 text-center md:gap-6">
          <h1 className="flex flex-col items-center text-[30px] leading-[34px] font-normal tracking-[-0.01em] uppercase sm:text-[44px] sm:leading-[48px] lg:text-[calc(52/1440*100vw)] lg:leading-[1.05]">
            <span>{intro.heading[0]}</span>
            <span>{intro.heading[1]}</span>
          </h1>
          <p className="text-h2 text-balance text-ink/60">{intro.label.join(" ")}</p>
        </div>

        <a
          href="#landmarks"
          aria-label="Scroll down"
          className="absolute right-5 bottom-5 flex size-[30px] items-center justify-center rounded-[5px] bg-white/80"
        >
          <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
            <path d="M6 0.6v12.2M1 7.6l5 5 5-5" stroke="currentColor" strokeWidth="1.2" fill="none" />
          </svg>
        </a>

        {/* Shade while the next section covers the hero */}
        <motion.div aria-hidden="true" style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-black" />
      </div>
    </section>
  );
}
