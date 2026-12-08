/*
  All the words and images on the homepage (the Globus brand page), one object per section.
  Edit text here; the components only handle layout and motion.
  Each project's own content lives in projects.ts (Neo's in neo.ts).

  Copy comes from globusdevelopers.com unless marked DRAFT — confirm DRAFT lines with the client.
*/

import type { FormatContent, IntroContent, PeopleContent } from "./types";

export const site = {
  project: "Neo",
  developer: "Globus Developers",
  url: "https://www.globusdevelopers.com", // live domain, used for the sitemap and share links
  phone: "+91 95 1978 1978",
  email: "info@globusdevelopers.com",
};

export const nav = {
  cta: "Enquire now", // live site's button label
  // Same labels and order as the live site's menu
  main: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Career", href: "/career" },
    { label: "Blogs", href: "/news" },
    { label: "Partner With Us", href: "/partner-with-us" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export const intro: IntroContent = {
  heading: ["Crafting skylines", "building futures"], // Globus tagline from the live site
  label: ["Villas, residences & townships in\u00a0Hyderabad"], // \u00a0: "in Hyderabad" never splits across lines. Approved 2026-12-08.
};

// "A legacy of landmarks": the photo that grows to full width.
export const format: FormatContent = {
  heading: ["A legacy", "of", "landmarks"],
  // Both sentences are the live site's own copy (homepage + About story).
  intro:
    "Our portfolio is a testament to our commitment to quality, innovation, and timeless design. From villa estates and integrated townships to contemporary residences across Hyderabad’s prime growth corridors, our projects reflect a vision that blends luxury with long-term value.",
  image: { src: "/neo/aerial-lake-4k.webp", alt: "Aerial view of Neo and the lake" },
};

// Every project, one full screen each (cards come from projects.ts).
export const showcase = {
  heading: "Our projects",
  button: "View project", // DRAFT
  corner: "Globus Developers",
  hintDesktop: "Drag or hover a project", // DRAFT
  hintPhone: "Swipe for more", // DRAFT
};

export const people: PeopleContent = {
  image: { src: "/projects/altus/am-sky.webp", alt: "A couple on the sky garden at Altus, above the city" },
  label: "Life at Globus",
  heading: ["Room to", "breathe, high up"], // DRAFT
};

export const newsTeaser = {
  button: "All news and insights", // DRAFT
};

export const footer = {
  // Copy below is word for word from the live site's footer.
  columns: { links: "Quick Links", projects: "Our Projects", contact: "Contact Us" },
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61574410631523" },
    { label: "X", href: "https://x.com/globusdevlopers" },
    { label: "Instagram", href: "https://www.instagram.com/globusdevelopers/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/globus-developers/" },
  ],
  copyright: "© 2026 Globus Developers",
  disclaimer:
    "All images are artist’s impressions for illustration only. Plans, sizes and specifications are indicative and subject to approval by the authorities. This website is not an offer or a contract. TG RERA: Neo P02400010006 · Altus P02400008439 · Treasor P02400003226 · Floresta P01100007551.",
};
