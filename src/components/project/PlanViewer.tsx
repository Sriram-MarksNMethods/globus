"use client";

import Image from "next/image";
import { useState } from "react";
import type { HomesContent } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";

/*
  Floor plans: centred headline and intro, the home types as a row of cards
  (the picked one gets a black bar on top), then the picked plan large and centred on white,
  and an Enquire button. Picking a card cross-fades to its plan.
*/
export function PlanViewer({ content: homes }: { content: HomesContent }) {
  const [active, setActive] = useState(0);

  return (
    <section id="plans" className="bg-white pt-[60px] pb-[60px] md:pt-[100px] md:pb-[100px]">
      <SplitHeading parts={homes.heading} />
      <p className="text-copy mx-auto mt-5 max-w-[453px] px-5 text-center text-[#555] md:text-grey">{homes.intro}</p>

      {/* Home types */}
      <ul role="tablist" aria-label="Home types" className="mt-10 grid grid-cols-1 gap-[10px] px-5 md:mt-[80px] md:grid-cols-3 md:gap-5">
        {homes.slides.map((slide, index) => (
          <li key={slide.text}>
            <button
              type="button"
              role="tab"
              aria-selected={index === active}
              onClick={() => setActive(index)}
              className={`relative flex h-full w-full flex-col gap-3 overflow-hidden rounded-[5px] bg-soft p-5 text-left transition-colors duration-500 ${
                index === active ? "text-black" : "text-grey hover:bg-chip hover:text-black"
              }`}
            >
              <span
                className={`absolute inset-x-0 top-0 h-[3px] origin-left bg-black transition-transform duration-700 ease-[cubic-bezier(0.25,0.74,0.22,0.99)] ${
                  index === active ? "scale-x-100" : "scale-x-0"
                }`}
                aria-hidden="true"
              />
              <span className="text-body">{slide.text}</span>
            </button>
          </li>
        ))}
      </ul>

      {/* The picked plan; all plans stacked, only the picked one visible */}
      <div className="relative mx-5 mt-5 aspect-[4/3] overflow-hidden rounded-[5px] border border-black/10 bg-white md:mx-auto md:mt-10 md:aspect-[16/10] md:w-[min(1100px,calc(100vw-40px))]">
        {homes.slides.map((slide, index) => (
          <Image
            key={slide.image.src}
            src={slide.image.src}
            alt={slide.image.alt}
            fill
            sizes="(min-width: 1024px) 1100px, 100vw"
            className={`transition-opacity duration-500 ${slide.photo ? "object-cover" : "object-contain p-5 md:p-10"} ${
              index === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="mt-8 flex justify-center px-5 md:mt-10">
        <Button href="#enquire" label="Enquire" className="w-[217px]" />
      </div>
    </section>
  );
}
