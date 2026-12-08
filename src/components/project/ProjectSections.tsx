import { ParallaxImage } from "@/components/ui/ParallaxImage";
import Link from "next/link";
import type { FullProject } from "@/content/projects";
import { fullProjects } from "@/content/projects";
import { Button, PlusIcon } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";

/*
  The sections of a project page, top to bottom.
  A project page is a buyer's page: facts, homes, plans, location and an enquiry form.
  It deliberately looks different from the homepage (no pinned scroll scenes) and
  costs little to scroll: plain images and CSS, the only moving parts are the
  3D photo carousel (Gallery.tsx) and the plan switcher (PlanViewer.tsx).
*/

type Props = { project: FullProject };

/* ------------------------------------------------------------------ Hero */
/* Full-screen photo, the project name very large on its bottom edge, key details on the right. */
export function ProjectHero({ project }: Props) {
  const { intro, tower } = project.sections;
  return (
    <section data-theme="dark" className="relative h-svh min-h-[560px] overflow-hidden bg-black text-white">
      <ParallaxImage src={tower.image.src} alt={tower.image.alt} priority sizes="100vw" quality={90} className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />


      <div className="absolute inset-x-5 bottom-5 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end md:gap-5">
        <div className="md:col-span-8">
          <p className="text-small text-white/60">
            {project.status} · {project.area}
          </p>
          <h1 className="mt-3 text-[16vw] leading-[0.82] font-normal tracking-[-0.05em] md:text-[13vw]">{project.name}</h1>
          <p className="text-h2 mt-5">
            {intro.heading[0]} {intro.heading[1]}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-5 border-t border-white/20 pt-4 md:col-span-3 md:col-start-10 md:grid-cols-1 md:gap-4">
          <div>
            <dt className="text-small text-white/60">Homes</dt>
            <dd className="text-body mt-1">{project.tagline}</dd>
          </div>
          {project.rera && (
            <div>
              <dt className="text-small text-white/60">TG RERA</dt>
              <dd className="text-body mt-1">{project.rera}</dd>
            </div>
          )}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Facts */
/* The key numbers in a row of centred cells under a hairline. */
export function KeyFacts({ project }: Props) {
  return (
    <section className="bg-white px-5 pt-5">
      <dl className="grid grid-cols-2 border-t border-black/10 md:flex">
        {project.facts.map((fact) => (
          <div key={fact.label} className="border-b border-black/10 px-2 py-5 text-center md:flex-1 md:border-b-0">
            <dd className="text-h2">{fact.value}</dd>
            <dt className="text-small mt-2 text-grey">{fact.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ------------------------------------------------------------------ Overview */
/* Headline, lead text and intro side by side, then two photos of different sizes. */
export function Overview({ project }: Props) {
  const { tower } = project.sections;
  return (
    <section className="bg-white pt-[40px] md:pt-[60px]">
      <SplitHeading parts={tower.heading} />

      <div className="mt-10 grid grid-cols-1 gap-5 px-5 md:mt-[80px] md:grid-cols-12">
        <p className="text-h2 md:col-span-6">{tower.lead}</p>
        <p className="text-copy text-[#555] md:text-grey md:col-span-4 md:col-start-9">{tower.intro}</p>
      </div>

      <div className="mt-[60px] grid grid-cols-1 gap-5 px-5 md:mt-[60px] md:grid-cols-12">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[5px] md:col-span-7">
          <ParallaxImage src={tower.images[0].src} alt={tower.images[0].alt} sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[5px] md:col-span-5 md:mt-[18vw]">
          <ParallaxImage src={tower.images[1].src} alt={tower.images[1].alt} sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Highlights */
/* A full-bleed photo under its headline, then the intro and two numbered highlights. */
export function Highlights({ project }: Props) {
  const { format } = project.sections;
  return (
    <section className="bg-white pt-[60px] md:pt-[100px]">
      <h2 className="text-h1 px-5 text-center">{format.heading.join(" ")}</h2>

      <div className="relative mt-10 aspect-[4/3] w-full md:mt-[60px] md:aspect-[1440/720]">
        <ParallaxImage src={format.image.src} alt={format.image.alt} sizes="100vw" className="object-cover" />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 px-5 md:mt-[60px] md:grid-cols-12 md:gap-5">
        <p className="text-h2 md:col-span-5">{format.intro}</p>
        {format.slides.map((slide, index) => (
          <div key={slide} className="border-t border-black/10 pt-4 md:col-span-3 md:first-of-type:col-start-7">
            <p className="text-small text-grey">{String(index + 1).padStart(2, "0")}</p>
            <p className="text-body mt-3">{slide}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Amenities */
/* Black section: headline, a large clubhouse photo with a smaller one and the amenity title beside it. */
export function Amenities({ project }: Props) {
  const { crown, people } = project.sections;
  return (
    <section data-theme="dark" className="mt-[60px] bg-black pt-5 pb-[60px] text-white md:mt-[60px] md:pb-[100px]">
      <p className="text-small px-5 text-grey">{people.label}</p>
      <SplitHeading parts={people.heading} className="mt-3" />

      <div className="mt-[60px] grid grid-cols-1 gap-5 px-5 md:mt-[60px] md:grid-cols-12">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[5px] md:col-span-8">
          <ParallaxImage src={crown.background.src} alt={crown.background.alt} sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col gap-5 md:col-span-4">
          <h3 className="text-h2">{crown.title}</h3>
          <div className="relative aspect-square overflow-hidden rounded-[5px] md:mt-auto">
            <ParallaxImage src={crown.image.src} alt={crown.image.alt} sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="relative aspect-[16/9] overflow-hidden rounded-[5px] md:col-span-12 md:aspect-[1400/560]">
          <ParallaxImage src={people.image.src} alt={people.image.alt} sizes="100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Location */
/* Black section: lead text and travel times on the left, the map on the right. */
export function ProjectLocation({ project }: Props) {
  const { location } = project.sections;
  return (
    <section id="location" data-theme="dark" className="bg-black pt-5 pb-[60px] text-white md:pb-[100px]">
      <SplitHeading parts={location.heading} />

      <div className="mt-[60px] grid grid-cols-1 gap-10 px-5 md:mt-[60px] md:grid-cols-12 md:gap-5">
        <div className="md:col-span-5">
          <p className="text-h2">{location.lead}</p>
          <ul className="mt-10">
            {location.times.map((time) => (
              <li key={time.place} className="flex items-baseline justify-between gap-5 border-t border-white/15 py-4">
                <span className="text-body">{time.place}</span>
                <span className="text-h2 shrink-0">
                  {time.minutes} <span className="text-small text-grey">{time.unit.join(" ")}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="text-copy mt-5 text-white/70 md:text-grey">{location.mapText}</p>
        </div>

        <div className="flex flex-col gap-5 md:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[5px] bg-[#111] md:aspect-auto md:min-h-[560px] md:flex-1">
            <iframe
              title={`Map showing ${location.project}`}
              src={`https://maps.google.com/maps?q=${location.coords.lat},${location.coords.lng}&t=k&z=17&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
            />
          </div>
          <Button href={location.mapsUrl} label={location.mapButton} variant="light" onDark className="w-[217px]" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ More projects */
/* The other ongoing projects as cards. */
export function MoreProjects({ project }: Props) {
  const others = fullProjects.filter((other) => other.slug !== project.slug);
  return (
    <section className="border-t border-black/10 bg-white px-5 pt-5 pb-[80px]">
      <h2 className="text-small text-grey">Other landmarks</h2>
      <ul className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
        {others.map((other) => (
          <li key={other.slug}>
            <Link href={`/projects/${other.slug}`} className="group block">
              <div className="relative aspect-[453/340] overflow-hidden rounded-[5px] bg-soft">
                <ParallaxImage
                  src={other.card.src}
                  alt={other.card.alt}
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.25,0.74,0.22,0.99)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-start justify-between gap-5">
                <div>
                  <h3 className="text-h2">{other.name}</h3>
                  <p className="text-body mt-2 text-grey">
                    {other.area} · {other.tagline}
                  </p>
                </div>
                <span className="flex size-[30px] shrink-0 items-center justify-center rounded-[5px] bg-chip">
                  <PlusIcon />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
