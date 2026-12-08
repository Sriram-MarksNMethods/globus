import type { Metadata } from "next";
import { AboutHero, Philosophy, Story } from "@/components/about/AboutSections";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "About | Globus Developers",
  description: "Globus Developers crafts luxury real estate across Hyderabad’s prime growth corridors, guided by vision, precision and legacy.",
};

/* About the developer: hero → philosophy → story → contact. (The projects are on the homepage and /projects.) */
export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <Philosophy />
      <Story />
      <ContactSection />
      <Footer />
    </main>
  );
}
