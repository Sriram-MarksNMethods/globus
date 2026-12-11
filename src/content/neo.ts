/*
  Neo's own words and images, used on its project page (/projects/neo).
  Facts come from globusdevelopers.com and the Neo floor plans.
  Lines marked DRAFT are written for this layout — confirm with the client.
*/

import type { CrownContent, ProjectFormatContent, HomesContent, LocationContent, TowerContent } from "./types";

export const mapsUrl = "https://maps.app.goo.gl/?q=NEO+by+Yula+Globus";

export const tower: TowerContent = {
  image: { src: "/neo/tower-dusk.webp", alt: "Neo tower rising above Kokapet at dusk" },
  heading: ["Fifty-eight floors", "of open sky"], // DRAFT
  intro:
    "Neopolis, located in Kokapet, Hyderabad, is a master-planned urban hub by HMDA, offering top-tier infrastructure and strategic connectivity near the Financial District and Gachibowli.",
  lead: "Tower A and Tower B rise side by side, with 3 and 4 BHK homes from 2,235 to 4,565 sft and landscaped decks at the crown of each tower.", // DRAFT
  note: ["TG RERA", "P02400010006"],
  button: { label: "About the project", href: "#about" },
  images: [
    { src: "/neo/facade-front.webp", alt: "Front elevation of Neo" },
    { src: "/neo/crown-decks.webp", alt: "Landscaped decks at the crown of Neo" },
  ],
};

export const format: ProjectFormatContent = {
  heading: ["The new", "Kokapet", "landmark"], // DRAFT
  intro:
    "It features wide roads, underground cabling, and zoned development, planned as a whole before the first tower rose.",
  image: { src: "/neo/aerial-decks.webp", alt: "Aerial view of the decks on Neo" },
  slides: [
    "Every home has an 11 ft ceiling height, so each room feels open and full of light from the moment you walk in.", // DRAFT
    "Each tower opens onto a grand lobby at ground level, a calm double-height welcome at the foot of fifty-eight floors.", // DRAFT
  ],
};

export const crown: CrownContent = {
  background: { src: "/neo/tower-dusk.webp", alt: "Neo at dusk" },
  title: "Landscaped decks crown both towers of Neo", // DRAFT
  image: { src: "/neo/crown-decks.webp", alt: "Crown of Neo with landscaped decks" },
  button: { label: "See the floor plans", href: "#plans" },
};

export const location: LocationContent = {
  project: "Neo",
  mapsUrl,
  heading: ["Close to", "everything"], // DRAFT
  label: ["Neopolis,", "Kokapet"],
  lead: "Neo sits in Neopolis, minutes from the Outer Ring Road, the Financial District and the offices of Gachibowli and HITEC City.", // DRAFT
  image: { src: "/neo/aerial-lake.webp", alt: "Neo from above, with the lake and the green of Neopolis around it" },
  button: { label: "Location", href: "#map" },
  text: "Combining sustainable planning with investment potential, Neopolis represents Hyderabad’s future in premium real estate and modern urban living.",
  times: [
    { minutes: "5", unit: ["min", "drive"], place: "ORR exit" },
    { minutes: "10", unit: ["min", "drive"], place: "Financial District" },
    { minutes: "10", unit: ["min", "drive"], place: "RGI Airport" },
    { minutes: "15", unit: ["min", "drive"], place: "HITEC City" },
  ],
  mapText: "Reputed schools and hospitals are five to ten minutes away, and the Gachibowli business district is a short drive along the ORR.", // DRAFT
  coords: { lat: 17.408515, lng: 78.3035234 },
  mapButton: "Open in Google Maps",
};

export const homes: HomesContent = {
  background: { src: "/neo/facade-front.webp", alt: "Neo front elevation" },
  heading: ["Homes made", "to measure"], // DRAFT
  intro: "Three home types across two towers, each laid out for light, privacy and room to grow.", // DRAFT
  slides: [
    {
      plans: [
        { src: "/neo/plans/a-typical.webp", alt: "Typical floor plan, Tower A" },
        { src: "/neo/plans/a-typical-47-56.webp", alt: "Typical floor plan, Tower A, floors 47 to 56" },
        { src: "/neo/plans/a-3bhk-2235-n-4.webp", alt: "2,235 sft 3 BHK, north facing, Tower A" },
        { src: "/neo/plans/a-3bhk-2235-n-5.webp", alt: "2,235 sft 3 BHK, north facing, Tower A" },
        { src: "/neo/plans/a-3bhk-2300-e.webp", alt: "2,300 sft 3 BHK, east facing, Tower A" },
        { src: "/neo/plans/a-3bhk-2300-w.webp", alt: "2,300 sft 3 BHK, west facing, Tower A" },
      ],
      text: "3 BHK · Tower A",
    },
    {
      plans: [
        { src: "/neo/plans/a-4bhk-3095-w.webp", alt: "3,095 sft 4 BHK, west facing, Tower A" },
        { src: "/neo/plans/a-4bhk-3215-w.webp", alt: "3,215 sft 4 BHK, west facing, Tower A" },
        { src: "/neo/plans/a-4bhk-3220-e.webp", alt: "3,220 sft 4 BHK, east facing, Tower A" },
        { src: "/neo/plans/a-4bhk-3460-e.webp", alt: "3,460 sft 4 BHK, east facing, Tower A" },
      ],
      text: "4 BHK · Tower A",
    },
    {
      plans: [
        { src: "/neo/plans/b-typical.webp", alt: "Typical floor plan, Tower B" },
        { src: "/neo/plans/b-4bhk-3430-n.webp", alt: "3,430 sft 4 BHK with maid room, north facing, Tower B" },
        { src: "/neo/plans/b-4bhk-3645-w.webp", alt: "3,645 sft 4 BHK with maid room, west facing, Tower B" },
        { src: "/neo/plans/b-4bhk-3690-w.webp", alt: "3,690 sft 4 BHK with maid room, west facing, Tower B" },
        { src: "/neo/plans/b-4bhk-4160-e.webp", alt: "4,160 sft 4 BHK with home theatre and maid room, east facing, Tower B" },
        { src: "/neo/plans/b-4bhk-4565-e.webp", alt: "4,565 sft 4 BHK with home theatre and maid room, east facing, Tower B" },
      ],
      text: "4 BHK · Tower B",
    },
    {
      plans: [{ src: "/neo/plans/master-plan.webp", alt: "Neo master plan" }],
      text: "Master plan",
    },
  ],
  button: { label: "Enquire", href: "#enquire" },
};
