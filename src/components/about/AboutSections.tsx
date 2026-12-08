"use client";

import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { useRef, useState } from "react";
import { motion, MotionValue, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { about } from "@/content/pages";
import { FinRibbon } from "@/components/brand/FinRibbon";
import { BlurReveal } from "@/components/ui/BlurReveal";

/* ------------------------------------------------------------------ Hero */
/* The fin sculpture video, full screen, no text on top.
   The headline stays in the page for search engines and screen readers only (sr-only). */
export function AboutHero() {
  return (
    <section className="relative h-svh overflow-hidden bg-white">
      <FinRibbon fill className="absolute inset-0 size-full" />
      <h1 className="sr-only">{about.heading.join(" ")}</h1>
    </section>
  );
}

/* ------------------------------------------------------------------ Philosophy */
/*
  Pinned full-screen photo: caption on the left, centred on the height; a compact frosted card on the right
  (along the bottom on phones and tablets), only as big as its content.
  Scrolling steps through Vision → Precision → Legacy: the photo cross-fades,
  the card's bars fill and its text blurs in.
*/
export function Philosophy() {
  const pinRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });
  const pillars = about.philosophy.pillars;
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setActive(Math.min(pillars.length - 1, Math.floor(value * pillars.length)));
  });

  return (
    <section ref={pinRef} data-theme="dark" className="relative h-[320vh] bg-black text-white">
      <div className="sticky top-0 h-svh overflow-hidden">
        {pillars.map((pillar, index) => (
          <motion.div
            key={pillar.name}
            className="absolute inset-0"
            animate={{ opacity: index === active ? 1 : 0 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
          >
            <ParallaxImage src={pillar.image.src} alt={pillar.image.alt} sizes="100vw" className="object-cover" />
          </motion.div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <p className="text-h2 absolute top-[100px] left-5 max-w-[420px] pr-5 md:top-1/2 md:-translate-y-1/2 md:pr-0">
          {about.philosophy.caption.join(" ")}
        </p>

        <div className="absolute inset-x-5 bottom-5 flex flex-col rounded-[5px] bg-[rgba(80,80,80,0.85)] p-5 md:top-1/2 md:right-5 md:bottom-auto md:left-auto md:w-[420px] md:-translate-y-1/2 md:p-[30px]">
          <div className="flex gap-5">
            {pillars.map((pillar, index) => (
              <Bar key={pillar.name} index={index} count={pillars.length} progress={scrollYProgress} />
            ))}
          </div>
          <p className="text-h1 mt-5 md:mt-[30px]">{active + 1}</p>
          <div className="relative mt-8 min-h-[130px] md:mt-[40px] md:min-h-[120px]">
            {pillars.map((pillar, index) => (
              <div key={pillar.name} className="absolute inset-x-0 top-0">
                <BlurReveal text={pillar.name} show={index === active} className="text-h2" />
                <BlurReveal text={pillar.text} show={index === active} className="text-body mt-4 text-white/80" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Bar({ index, count, progress }: { index: number; count: number; progress: MotionValue<number> }) {
  const fill = useTransform(progress, [index / count, (index + 1) / count], [0, 1]);
  return (
    <div className="h-[2px] flex-1 bg-white/25">
      <motion.div style={{ scaleX: fill, originX: 0 }} className="h-full bg-white" />
    </div>
  );
}

/* ------------------------------------------------------------------ Story */
/* Centred lead line, then the photo left with two paragraphs beside it, centred on its height. */
export function Story() {
  return (
    <section className="bg-white pt-[40px] md:pt-[80px]">
      <div className="grid grid-cols-1 gap-5 px-5 md:grid-cols-12">
        <p className="text-h2 mb-5 text-center md:col-span-8 md:col-start-3 md:mb-[80px]">{about.story.lead}</p>
        <div className="relative aspect-[927/618] overflow-hidden rounded-[5px] md:col-span-8">
          <ParallaxImage src={about.story.image.src} alt={about.story.image.alt} sizes="66vw" className="object-cover" />
        </div>
        <div className="flex flex-col gap-5 md:col-span-4 md:justify-center md:pl-5">
          {about.story.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 20)} className="text-[17px] leading-[26px] text-[#444] md:text-[20px] md:leading-[30px]">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
