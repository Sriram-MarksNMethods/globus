import { format, intro } from "@/content/home";
import { Opening } from "@/components/home/Opening";
import { Intro } from "@/components/home/Intro";
import { Format } from "@/components/home/Format";
import { ProjectStack } from "@/components/home/ProjectStack";
import { NewsTeaser } from "@/components/home/NewsTeaser";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/layout/Footer";

/* Homepage (Globus brand page): sections in the order they appear, content from content/home.ts. */
export default function HomePage() {
  return (
    <main>
      <Opening />
      <Intro content={intro} />
      <Format content={format} />
      <ProjectStack />
      <NewsTeaser />
      <ContactSection />
      <Footer />
    </main>
  );
}
