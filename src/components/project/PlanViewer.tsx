"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { HomesContent } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";

/*
  Floor plans: centred headline and intro, the home types as a row of cards
  (the picked one gets a black bar on top), then the picked plan large and centred on white,
  and an Enquire button. Picking a card cross-fades to its first plan; the arrows step through the rest.
*/
export function PlanViewer({ content: homes }: { content: HomesContent }) {
  const [active, setActive] = useState(0);
  const [step, setStep] = useState(0);
  const plans = homes.slides[active].plans;
  const go = (by: number) => setStep((current) => (current + by + plans.length) % plans.length);

  // Lightbox: a native <dialog> (Esc closes it, focus stays inside); arrow keys step through the plans.
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") go(-1);
      if (event.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <section id="plans" className="bg-white pt-[60px] pb-[60px] md:pt-[100px] md:pb-[100px]">
      <SplitHeading parts={homes.heading} />
      <p className="text-copy mx-auto mt-5 max-w-[453px] px-5 text-center text-[#555] md:text-grey">{homes.intro}</p>

      {/* Home types */}
      <ul role="tablist" aria-label="Home types" className="mt-8 flex flex-wrap justify-center gap-[10px] px-5 md:mt-10">
        {homes.slides.map((slide, index) => (
          <li key={slide.text}>
            <button
              type="button"
              role="tab"
              aria-selected={index === active}
              onClick={() => {
                setActive(index);
                setStep(0);
              }}
              className={`relative flex overflow-hidden rounded-[5px] bg-soft px-5 py-3 whitespace-nowrap transition-colors duration-500 ${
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

      {/*
        The picked home type's plans (from the live site), one at a time.
        The frame is sized to fit one screen with the cards above it: never taller than the viewport minus ~300px.
        Arrows sit on either side on desktop and over the frame's edges on phones.
      */}
      <div className="mt-5 flex items-center justify-center gap-5 px-5 md:mt-8">
        <SideArrow by={-1} onClick={go} hidden={plans.length < 2} className="hidden size-[50px] md:flex" />
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[5px] border border-black/10 bg-white md:w-[min(1100px,calc(100vw_-_180px),calc((100svh_-_300px)_*_16_/_9))]">
          {homes.slides.map((slide, typeIndex) =>
            slide.plans.map((plan, planIndex) => (
              <Image
                key={`${typeIndex}-${plan.src}`}
                src={plan.src}
                alt={plan.alt}
                fill
                sizes="(min-width: 1280px) 1100px, 100vw"
                quality={90}
                className={`object-contain transition-opacity duration-500 ${
                  typeIndex === active && planIndex === step ? "opacity-100" : "opacity-0"
                }`}
              />
            )),
          )}
          <button type="button" onClick={() => setOpen(true)} aria-label="Open the plan full screen" className="absolute inset-0 cursor-zoom-in" />
          <SideArrow by={-1} onClick={go} hidden={plans.length < 2} className="absolute top-1/2 left-[10px] flex size-10 -translate-y-1/2 md:hidden" />
          <SideArrow by={1} onClick={go} hidden={plans.length < 2} className="absolute top-1/2 right-[10px] flex size-10 -translate-y-1/2 md:hidden" />
        </div>
        <SideArrow by={1} onClick={go} hidden={plans.length < 2} className="hidden size-[50px] md:flex" />
      </div>

      {/* Count */}
      {plans.length > 1 && (
        <p className="text-body mx-5 mt-[10px] text-center tabular-nums text-grey" aria-live="polite">
          {step + 1} / {plans.length}
        </p>
      )}

      {/* Lightbox */}
      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(event) => event.target === event.currentTarget && setOpen(false)}
        data-lenis-prevent
        aria-label="Floor plan"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-white p-0 backdrop:bg-black/60"
      >
        {open && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between p-5">
              <p className="text-body tabular-nums text-grey">
                {plans.length > 1 && `${step + 1} / ${plans.length}`}
              </p>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="flex size-[50px] items-center justify-center rounded-[5px] bg-soft transition-colors duration-500 hover:bg-chip">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>
            </div>
            <div className="flex min-h-0 flex-1 items-center gap-5 px-5 pb-5">
              <SideArrow by={-1} onClick={go} hidden={plans.length < 2} className="hidden size-[50px] md:flex" />
              <div className="relative h-full flex-1">
                <Image src={plans[step].src} alt={plans[step].alt} fill sizes="100vw" quality={95} className="object-contain" />
                <SideArrow by={-1} onClick={go} hidden={plans.length < 2} className="absolute top-1/2 left-0 flex size-10 -translate-y-1/2 md:hidden" />
                <SideArrow by={1} onClick={go} hidden={plans.length < 2} className="absolute top-1/2 right-0 flex size-10 -translate-y-1/2 md:hidden" />
              </div>
              <SideArrow by={1} onClick={go} hidden={plans.length < 2} className="hidden size-[50px] md:flex" />
            </div>
          </div>
        )}
      </dialog>

      <div className="mt-8 flex justify-center px-5">
        <Button href="#enquire" label="Enquire" className="w-[217px]" />
      </div>
    </section>
  );
}

function SideArrow({ by, onClick, hidden, className }: { by: number; onClick: (by: number) => void; hidden: boolean; className: string }) {
  return (
    <button
      type="button"
      onClick={() => onClick(by)}
      aria-label={by < 0 ? "Previous plan" : "Next plan"}
      className={`${className} shrink-0 items-center justify-center rounded-[5px] bg-soft transition-colors duration-500 hover:bg-chip ${hidden ? "invisible" : ""}`}
    >
      <Arrow className={by < 0 ? "rotate-180" : ""} />
    </button>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className={className}>
      <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
