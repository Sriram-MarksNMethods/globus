import Link from "next/link";

/*
  The two button shapes used everywhere:

  size "md"   → 40px tall, label left, plus icon right, both centred on one line (header)
  size "sm"   → 30px tall pill, label left, plus icon right (header, chips)
  size "tall" → 50px tall block, label top-left, plus icon bottom-right (in sections)

  variant "dark"  → black (or white when `onDark`)
  variant "light" → light grey (or translucent white when `onDark`)

  Hover ("corner fill"): a circle grows out of the plus icon until it fills the button, and the plus turns a quarter.
  Black → charcoal, grey → black (white text), white → light grey, translucent → white (black text).
*/

type Props = {
  href: string;
  label: string;
  variant?: "dark" | "light";
  size?: "sm" | "md" | "tall";
  onDark?: boolean; // the button sits on a black section
  className?: string;
  onClick?: () => void;
};

const EASE = "ease-[cubic-bezier(0.25,0.74,0.22,0.99)]";

/* Tall buttons: the icon in the bottom-right corner, set in by the same 11.5px the label's letters sit from the
   top-left corner (10px padding + the font's own 1.5px of space around capitals), so both corners match. */
export const CORNER_ICON = "self-end mr-[1.5px] mb-[1.5px]";

function colors(variant: "dark" | "light", onDark: boolean) {
  if (variant === "dark") return onDark ? { base: "bg-white text-black", fill: "bg-chip" } : { base: "bg-black text-white", fill: "bg-[#333]" };
  return onDark
    ? { base: "bg-white/15 text-white hover:text-black", fill: "bg-white" }
    : { base: "bg-chip text-black hover:text-white", fill: "bg-black" };
}

export function Button({ href, label, variant = "dark", size = "tall", onDark = false, className = "", onClick }: Props) {
  const shape =
    size === "sm"
      ? "h-[30px] flex-row items-center justify-between px-[10px]"
      : size === "md"
        ? "h-10 flex-row items-center justify-between px-[14px]"
        : "h-[50px] flex-col justify-between p-[10px]";
  const { base, fill } = colors(variant, onDark);
  const isExternal = href.startsWith("http") || href.startsWith("tel:");

  return (
    <Link
      href={href}
      onClick={onClick}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className={`group relative isolate flex overflow-hidden rounded-[5px] text-left text-small transition-colors duration-[600ms] ${EASE} ${base} ${shape} ${className}`}
    >
      <span className="leading-none">{label}</span>
      <FillingPlus fill={fill} className={size === "tall" ? CORNER_ICON : ""} />
    </Link>
  );
}

/* The plus icon, with the hover circle growing out from behind it (the button needs `group relative isolate overflow-hidden`). */
export function FillingPlus({ fill, className = "", spinning = false }: { fill: string; className?: string; spinning?: boolean }) {
  return (
    <span className={`relative flex shrink-0 ${className}`}>
      <span
        aria-hidden="true"
        className={`absolute top-1/2 left-1/2 -z-10 size-0 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height] duration-700 ${EASE} group-hover:size-[560px] group-disabled:size-0 ${fill}`}
      />
      <PlusIcon className={spinning ? "animate-spin" : ""} />
    </span>
  );
}

export function PlusIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`shrink-0 transition-transform duration-[600ms] ${EASE} group-hover:rotate-90 ${className}`}
    >
      <path d="M8 0v6.5M8 9.5V16M0 8h6.5M9.5 8H16" stroke="currentColor" strokeWidth="1.2" fill="none" />
    </svg>
  );
}
