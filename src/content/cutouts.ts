import type { StaticImageData } from "next/image";
import choir from "@/assets/cutouts/choir.webp";
import childrenYouth from "@/assets/cutouts/children-youth.webp";
import men from "@/assets/cutouts/men.webp";
import women from "@/assets/cutouts/women.webp";
import group1741 from "@/assets/cutouts/group-1741.webp";
import group1750 from "@/assets/cutouts/group-1750.webp";
import group1760 from "@/assets/cutouts/group-1760.webp";
import group1767 from "@/assets/cutouts/group-1767.webp";
import welcomeCouple from "@/assets/cutouts/welcome-couple.webp";
import tones from "./cutout-tones.json";

/** Backdrop shades taken from the photo's own dominant clothing colour (scripts/cutouts.py). */
export type Tone = { base: string; deep: string; glow: string; soft: string; mist: string };

export type Cutout = {
  src: StaticImageData;
  alt: string;
  /** Short visible caption: describes only what the photograph shows. */
  caption: string;
  tone: Tone;
};

/**
 * The church's own group portraits (unitedchurchhamburg.com, 2019–2020) with the background removed
 * (scripts/cutouts.py), so the people stand on the site's own stage instead of a framed photo.
 */
export const cutouts = {
  choir: { src: choir, alt: "The church choir in burgundy robes", caption: "The choir", tone: tones["choir"] },
  childrenYouth: { src: childrenYouth, alt: "Children, teenagers and young adults of the church together", caption: "Children and young people", tone: tones["children-youth"] },
  women: { src: women, alt: "The women of the church in colourful traditional dress and head wraps", caption: "The women", tone: tones["women"] },
  men: { src: men, alt: "The men of the church together", caption: "The men", tone: tones["men"] },
  group1760: { src: group1760, alt: "Members of the church seated and standing together", caption: "Church family", tone: tones["group-1760"] },
  group1741: { src: group1741, alt: "Members of the church in festive dress", caption: "Church family", tone: tones["group-1741"] },
  group1750: { src: group1750, alt: "Members of the church in festive dress, seated and standing", caption: "Church family", tone: tones["group-1750"] },
  group1767: { src: group1767, alt: "Four members of the church, two seated and two standing", caption: "Church family", tone: tones["group-1767"] },
  welcomeCouple: { src: welcomeCouple, alt: "A smiling couple of the church", caption: "Welcome", tone: tones["welcome-couple"] },
} satisfies Record<string, Cutout>;

export const heroSlides: Cutout[] = [cutouts.choir, cutouts.childrenYouth, cutouts.women, cutouts.men];

export const familyScroll: Cutout[] = [
  cutouts.choir,
  cutouts.childrenYouth,
  cutouts.women,
  cutouts.men,
  cutouts.group1760,
  cutouts.group1750,
];
