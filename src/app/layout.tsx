import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { site } from "@/content/home";
import "./globals.css";

const onest = Onest({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-onest",
});

export const metadata: Metadata = {
  // The live address, so share images and links point to the real site.
  metadataBase: new URL(site.url),
  title: "Globus Developers | Luxury Real Estate in Hyderabad", // DRAFT
  description:
    "Globus Developers crafts luxury villas, residences and townships across Hyderabad: Neo, Altus, Treasor and Floresta, with Westlyn and Tukkuguda coming next.", // DRAFT
};

/* interactiveWidget "resizes-visual": on phones the keyboard slides over the page instead of shrinking it.
   Without it (Android) every full-screen section shrinks when a form field is tapped and the page jumps. */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  interactiveWidget: "resizes-visual",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning on <html>: the script below may add data-intro before React loads.
    <html lang="en" className={onest.variable} suppressHydrationWarning>
      <head>
        {/* Only the homepage opening (Opening.tsx) flies the logo into the header, once per tab; every other page,
            and the homepage once the opening has been seen, shows the header logo straight away. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(location.pathname!=="/"||sessionStorage.getItem("globus-intro-seen")==="1")document.documentElement.dataset.intro="done";}catch(e){if(location.pathname!=="/")document.documentElement.dataset.intro="done";}`,
          }}
        />
      </head>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) add attributes to <body>
          before React loads; this ignores those, and only on this one tag. */}
      <body id="top" suppressHydrationWarning>
        <SmoothScroll>
          <Header />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
