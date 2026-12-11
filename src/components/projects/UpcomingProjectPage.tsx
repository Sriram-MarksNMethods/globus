import { ParallaxImage } from "@/components/ui/ParallaxImage";
import type { UpcomingProject } from "@/content/projects";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";

/*
  Short page for a project that hasn't launched yet:
  full-bleed photo with the headline on its bottom edge, a description, its photos from the live site, and a register-interest call.
*/
export function UpcomingProjectPage({ project }: { project: UpcomingProject }) {
  return (
    <>
      <section data-theme="dark" className="relative h-svh overflow-hidden bg-black text-white">
        <ParallaxImage src={project.hero.src} alt={project.hero.alt} priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute inset-x-5 bottom-5 flex flex-col items-center gap-3 text-center">
          <p className="text-small">
            {project.name} · {project.status}
          </p>
          <h1 className="text-h1">{project.heading.join(" ")}</h1>
        </div>
      </section>

      <section className="bg-white pt-[60px] pb-[80px] md:pt-[120px]">
        <div className="grid grid-cols-1 gap-5 px-5 md:grid-cols-12">
          <p className="text-h2 text-center md:col-span-8 md:col-start-3">{project.description}</p>
        </div>
        {project.gallery && (
          <div className="mt-[60px] grid grid-cols-1 gap-5 px-5 md:grid-cols-2">
            {project.gallery.map((image) => (
              <div key={image.src} className="relative aspect-[3/2] overflow-hidden rounded-[5px]">
                <ParallaxImage src={image.src} alt={image.alt} sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
        )}
        <SplitHeading parts={["Register", "your interest"]} className="mt-[60px] md:mt-[60px]" />
        <div className="mt-5 flex justify-center gap-5 px-5">
          <Button href="tel:+919519781978" label="Call +91 95 1978 1978" className="w-[217px]" />
          <Button href="mailto:info@globusdevelopers.com" label="Email us" variant="light" className="w-[217px]" />
        </div>
      </section>
    </>
  );
}
