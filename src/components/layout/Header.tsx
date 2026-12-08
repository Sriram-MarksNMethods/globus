"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { nav } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { Menu } from "./Menu";

/*
  Fixed header. Tablets and desktops: menu button on the left, logo, main CTA on the right.
  Phones: logo on the left, menu button on the right (no CTA).
  It turns white-on-black while a section marked data-theme="dark" sits under it.
  Phones and portrait tablets: it slides away while scrolling down and comes back on a solid bar
  (white, or black over dark sections) when scrolling up, so it never sits on top of the content.
*/
export function Header() {
  const [onDark, setOnDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // The browser tells us when a dark section crosses a 1px line at the header's middle
  // (no measuring on every scroll). Re-done on each page, as every page has its own sections.
  const pathname = usePathname();
  useEffect(() => {
    const headerMiddle = 35;
    const underHeader = new Set<Element>();
    let observer: IntersectionObserver | undefined;

    function watch() {
      observer?.disconnect();
      underHeader.clear();
      const next = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) underHeader.add(entry.target);
            else underHeader.delete(entry.target);
          });
          setOnDark(underHeader.size > 0);
        },
        { rootMargin: `-${headerMiddle}px 0px -${window.innerHeight - headerMiddle - 1}px 0px` },
      );
      document.querySelectorAll('[data-theme="dark"]').forEach((section) => next.observe(section));
      observer = next;
    }

    watch();
    window.addEventListener("resize", watch);
    return () => {
      window.removeEventListener("resize", watch);
      observer?.disconnect();
    };
  }, [pathname]);

  // The page behind the open menu must not scroll (on iPhones a swipe on the menu would drag it).
  const lenis = useLenis();
  useEffect(() => {
    if (!menuOpen) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen, lenis]);

  // Phones: hide while scrolling down, show again (on a solid bar) when scrolling up.
  // Tablets and desktops: only the logo does this (the buttons stay put).
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 8) return; // ignore tiny jitters
      // While the homepage opening is still flying its logo into the header, keep the spot still.
      const introDone = document.documentElement.dataset.intro === "done";
      setHidden(introDone && y > lastY && y > 80);
      setSolid(y > 80);
      lastY = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The thank-you page is a plain page with no header.
  if (pathname === "/thank-you") return null;

  const dark = onDark && !menuOpen;
  const bar = solid && !menuOpen ? (dark ? "max-md:bg-black" : "max-md:bg-white") : "";

  return (
    <>
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start justify-between p-5 transition-[translate,background-color] duration-500 ease-[cubic-bezier(0.25,0.74,0.22,0.99)] ${bar} ${
          hidden && !menuOpen ? "max-md:-translate-y-full" : ""
        }`}
      >
        <div className="pointer-events-auto flex gap-[10px] max-md:ml-auto">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={`flex h-10 w-[64px] items-center justify-center rounded-[5px] transition-colors duration-[600ms] ${
              menuOpen ? "bg-[#333] text-white" : dark ? "bg-white text-black" : "bg-black text-white hover:bg-[#333]"
            }`}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Globus logo: dark on light sections, white on dark ones */}
        <Link href="/" onClick={() => setMenuOpen(false)}
          aria-label="Globus Developers, home"
          className={`pointer-events-auto absolute top-[14px] left-5 transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.25,0.74,0.22,0.99)] md:top-[4px] md:left-[calc(2*20px+2*(100vw-220px)/12)] ${
            hidden && !menuOpen ? "md:-translate-y-[130%] md:opacity-0" : ""
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={dark ? "/brand/globus-logo-light.svg" : "/brand/globus-logo-dark.svg"}
            alt="Globus Developers"
            width={212}
            height={72}
            data-header-logo
            // On the homepage, hidden until the opening (Opening.tsx) has flown its logo into this spot.
            className="h-[52px] w-auto opacity-0 md:h-[72px] [html[data-intro=done]_&]:opacity-100"
          />
        </Link>

        <Button href="/contact" onClick={() => setMenuOpen(false)} label={nav.cta} size="md" onDark={dark} className="pointer-events-auto hidden w-[190px] md:flex" />
      </header>

      <Menu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

function MenuIcon() {
  return (
    <svg width="34" height="8" viewBox="0 0 34 8" aria-hidden="true">
      <path d="M0 1h34M8.5 7h17" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 4l5.3 5.3M10.7 10.7L16 16M16 4l-5.3 5.3M9.3 10.7L4 16" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

