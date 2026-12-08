"use client";

import Link from "next/link";
import { footer, nav } from "@/content/home";

/*
  Full-screen menu: a plain light screen with one centred grey card on top.
  Main links large at the top; under a rule, the social links in a row.
  The card is as tall as its content. Any click closes the menu: a link, a social link (opens a new tab),
  the card itself or the space around it.
*/
export function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      className={`fixed inset-0 z-30 bg-[#e2e2e2] transition-opacity duration-500 ${
        open ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!open}
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="absolute inset-x-5 top-[100px] flex max-h-[calc(100svh-120px)] flex-col gap-[60px] overflow-y-auto overscroll-contain rounded-[5px] bg-soft p-5 md:inset-x-auto md:top-[141px] md:left-1/2 md:max-h-[calc(100svh-161px)] md:w-[560px] md:-translate-x-1/2 md:gap-[80px] md:p-[30px] tablet:inset-x-auto tablet:top-[141px] tablet:left-1/2 tablet:max-h-[calc(100svh-161px)] tablet:w-[560px] tablet:-translate-x-1/2 tablet:gap-[80px] tablet:p-[30px]"
      >
        <ul>
          {nav.main.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="text-h2 block py-[2px] hover:text-grey md:text-[32px] md:leading-[35px] tablet:text-[32px] tablet:leading-[35px]">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="flex flex-wrap gap-x-5 gap-y-1 border-t border-black/10 pt-5">
          {footer.socials.map((social) => (
            <li key={social.label}>
              <a href={social.href} target="_blank" rel="noreferrer" className="text-body block py-[2px] text-grey hover:text-black">
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
