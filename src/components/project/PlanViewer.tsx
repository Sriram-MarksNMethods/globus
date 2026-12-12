"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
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
  // While it is open the page behind does not scroll (smooth scroll stopped + page overflow hidden).
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      root.style.overflow = before;
      lenis?.start();
    };
  }, [open, lenis]);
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
        onClick={(event) => {
          const target = event.target as HTMLElement;
          if (target.closest("button, [data-plan-zoom]")) return;
          setOpen(false);
        }}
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
                <ZoomablePlan key={plans[step].src} src={plans[step].src} alt={plans[step].alt} onEmptyClick={() => setOpen(false)} />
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

/*
  The plan inside the lightbox, zoomable: + / − buttons (and the reset in between), mouse wheel or
  trackpad pinch, two-finger pinch on phones, double-click / double-tap to jump in and out.
  Zoomed in, drag to move around. A click on the white space around the drawing calls onEmptyClick (closes).
*/
const MIN = 1;
const MAX = 4;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function ZoomablePlan({ src, alt, onEmptyClick }: { src: string; alt: string; onEmptyClick: () => void }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({ moved: false, pinchStart: 0, scaleStart: 1 });

  // Keep the drawing from being dragged off screen: at most half the extra size in each direction.
  const fit = (scale: number, x: number, y: number) => {
    const box = boxRef.current?.getBoundingClientRect();
    if (!box || scale <= 1) return { scale: clamp(scale, MIN, MAX), x: 0, y: 0 };
    const limitX = (box.width * (scale - 1)) / 2;
    const limitY = (box.height * (scale - 1)) / 2;
    return { scale, x: clamp(x, -limitX, limitX), y: clamp(y, -limitY, limitY) };
  };

  // Zoom towards a point on screen (the cursor, the pinch centre, or the middle for the buttons).
  const zoomTo = (next: number, clientX?: number, clientY?: number) =>
    setView((v) => {
      const scale = clamp(next, MIN, MAX);
      const box = boxRef.current?.getBoundingClientRect();
      if (!box || clientX === undefined || clientY === undefined) return fit(scale, (v.x * scale) / v.scale, (v.y * scale) / v.scale);
      const px = clientX - (box.left + box.width / 2);
      const py = clientY - (box.top + box.height / 2);
      const ratio = scale / v.scale;
      return fit(scale, px - (px - v.x) * ratio, py - (py - v.y) * ratio);
    });

  // Wheel: a passive listener can't stop the page, so it is added by hand.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      setView((v) => {
        const scale = clamp(v.scale * Math.exp(-event.deltaY * (event.ctrlKey ? 0.01 : 0.002)), MIN, MAX);
        const rect = box.getBoundingClientRect();
        const px = event.clientX - (rect.left + rect.width / 2);
        const py = event.clientY - (rect.top + rect.height / 2);
        const ratio = scale / v.scale;
        return fit(scale, px - (px - v.x) * ratio, py - (py - v.y) * ratio);
      });
    };
    box.addEventListener("wheel", onWheel, { passive: false });
    return () => box.removeEventListener("wheel", onWheel);
  });

  // Is a screen point on the drawing itself (not the white letterbox the contained image leaves)?
  const onDrawing = (clientX: number, clientY: number) => {
    const img = imgRef.current;
    if (!img || !img.naturalWidth) return true;
    const r = img.getBoundingClientRect();
    const ratio = img.naturalWidth / img.naturalHeight;
    const width = Math.min(r.width, r.height * ratio);
    const height = width / ratio;
    const left = r.left + (r.width - width) / 2;
    const top = r.top + (r.height - height) / 2;
    return clientX >= left && clientX <= left + width && clientY >= top && clientY <= top + height;
  };

  const onPointerDown = (event: React.PointerEvent) => {
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    gesture.current.moved = false;
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      gesture.current.pinchStart = Math.hypot(a.x - b.x, a.y - b.y);
      gesture.current.scaleStart = view.scale;
    }
  };
  const onPointerMove = (event: React.PointerEvent) => {
    const last = pointers.current.get(event.pointerId);
    if (!last) return;
    const dx = event.clientX - last.x;
    const dy = event.clientY - last.y;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (Math.abs(dx) + Math.abs(dy) > 2) gesture.current.moved = true;
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (gesture.current.pinchStart) zoomTo((gesture.current.scaleStart * distance) / gesture.current.pinchStart, (a.x + b.x) / 2, (a.y + b.y) / 2);
    } else if (view.scale > 1) {
      setView((v) => fit(v.scale, v.x + dx, v.y + dy));
    }
  };
  const onPointerUp = (event: React.PointerEvent) => {
    pointers.current.delete(event.pointerId);
    if (pointers.current.size < 2) gesture.current.pinchStart = 0;
  };
  const onClick = (event: React.MouseEvent) => {
    if (gesture.current.moved) return;
    if (!onDrawing(event.clientX, event.clientY)) onEmptyClick();
  };

  const step = (by: number) => zoomTo(view.scale * (by > 0 ? 1.5 : 1 / 1.5));

  return (
    <>
      <div
        ref={boxRef}
        data-plan-zoom
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClick={onClick}
        onDoubleClick={(event) => (view.scale > 1 ? setView({ scale: 1, x: 0, y: 0 }) : zoomTo(2.5, event.clientX, event.clientY))}
        className={`absolute inset-x-0 top-0 bottom-[60px] touch-none overflow-hidden select-none ${view.scale > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"}`}
      >
        <div
          className="absolute inset-0 transition-transform duration-150 ease-out"
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
        >
          <Image ref={imgRef} src={src} alt={alt} fill sizes="100vw" quality={95} draggable={false} className="pointer-events-none object-contain" />
        </div>
      </div>

      {/* Zoom controls */}
      <div className="absolute bottom-0 left-1/2 z-10 flex -translate-x-1/2 items-center gap-[10px]">
        <ZoomButton label="Zoom out" onClick={() => step(-1)} disabled={view.scale <= MIN}>
          <path d="M1 7h12" stroke="currentColor" strokeWidth="1.2" />
        </ZoomButton>
        <button
          type="button"
          onClick={() => setView({ scale: 1, x: 0, y: 0 })}
          aria-label="Reset zoom"
          className="text-small flex h-10 min-w-[64px] items-center justify-center rounded-[5px] bg-soft px-3 tabular-nums transition-colors duration-500 hover:bg-chip"
        >
          {Math.round(view.scale * 100)}%
        </button>
        <ZoomButton label="Zoom in" onClick={() => step(1)} disabled={view.scale >= MAX}>
          <path d="M1 7h12M7 1v12" stroke="currentColor" strokeWidth="1.2" />
        </ZoomButton>
      </div>
    </>
  );
}

function ZoomButton({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex size-10 items-center justify-center rounded-[5px] bg-soft transition-colors duration-500 hover:bg-chip disabled:opacity-40 disabled:hover:bg-soft"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        {children}
      </svg>
    </button>
  );
}
