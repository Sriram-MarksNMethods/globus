import { Suspense } from "react";
import type { Metadata } from "next";
import { ThankYou } from "@/components/contact/ThankYou";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Thank you | Globus Developers",
  robots: { index: false, follow: false },
};

/*
  Where every form lands after a confirmed send: a plain page, no header (hidden in Header.tsx) or footer.
  /thank-you?project=westlyn offers that project's brochure, when it has one (`brochure` in projects.ts).
  The ?project= part is read in the browser, so this page can still be built ahead of time.
*/
const brochures = Object.fromEntries(
  projects.filter((project) => project.brochure).map((project) => [project.slug, { name: project.name, file: project.brochure! }]),
);

export default function ThankYouPage() {
  return (
    <main>
      {/* While the address is read: the same black screen the form's send animation ends on. */}
      <Suspense fallback={<div className="fixed inset-0 bg-black" />}>
        <ThankYou brochures={brochures} />
      </Suspense>
    </main>
  );
}
