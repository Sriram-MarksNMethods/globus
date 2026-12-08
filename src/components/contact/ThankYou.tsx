"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { Button, CORNER_ICON, FillingPlus } from "@/components/ui/Button";

const EASE = [0.25, 0.74, 0.22, 0.99] as const;

/*
  Plain white screen: the Globus logo (links home) with the thank-you message under it, centred,
  then "Back to home" and, when the chosen project has one, "Download brochure".
  It opens on the black screen with the white logo that the form's send animation ended on,
  which lifts away like a curtain while the logo and message rise in.
*/
export function ThankYou({ brochures }: { brochures: Record<string, { name: string; file: string }> }) {
  const chosen = brochures[useSearchParams().get("project") ?? ""];
  const brochure = chosen?.file;
  const projectName = chosen?.name;

  // The form's black wipe is still on top; our identical curtain is underneath it now, so take the wipe away.
  useEffect(() => {
    document.getElementById("sent-wipe")?.remove();
  }, []);
  return (
    <section className="flex min-h-svh flex-col items-center justify-center bg-white px-5 text-center">
      <Curtain />
      <motion.div
        className="flex flex-col items-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 1, ease: EASE }}
      >
        <Link href="/" aria-label="Globus Developers, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/globus-logo-dark.svg" alt="Globus Developers" width={212} height={72} className="h-[70px] w-auto md:h-[100px]" />
        </Link>
        <h1 className="text-h1 mt-10 md:mt-[60px]">Thank you</h1>
        <p className="mt-5 text-[17px] leading-[26px] text-[#444] md:text-[22px] md:leading-[33px]">We&apos;ll be in touch shortly.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-[10px]">
          <Button href="/" label="Back to home" variant="light" className="w-[217px]" />
          {brochure && (
            <a
              href={brochure}
              download={`${projectName ?? "Globus"} brochure.pdf`}
              className="group text-small relative isolate flex h-[50px] w-[217px] flex-col justify-between overflow-hidden rounded-[5px] bg-black p-[10px] text-left text-white"
            >
              <span className="leading-none">Download brochure</span>
              <FillingPlus fill="bg-[#333]" className={CORNER_ICON} />
            </a>
          )}
        </div>
      </motion.div>
    </section>
  );
}

/* The black panel with the white logo, lifting off the top of the screen. */
function Curtain() {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-black"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ delay: 0.35, duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.img
        src="/brand/globus-logo-light.svg"
        alt=""
        className="h-[70px] w-auto md:h-[100px]"
        animate={{ opacity: 0, y: -40 }}
        transition={{ delay: 0.3, duration: 0.6, ease: EASE }}
      />
    </motion.div>
  );
}
