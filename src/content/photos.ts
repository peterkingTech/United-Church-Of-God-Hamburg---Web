import type { StaticImageData } from "next/image";
import x01 from "@/assets/christmas-2019/01.jpg";
import x02 from "@/assets/christmas-2019/02.jpg";
import x03 from "@/assets/christmas-2019/03.jpg";
import x04 from "@/assets/christmas-2019/04.jpg";
import x05 from "@/assets/christmas-2019/05.jpg";
import x06 from "@/assets/christmas-2019/06.jpg";
import x07 from "@/assets/christmas-2019/07.jpg";
import x08 from "@/assets/christmas-2019/08.jpg";
import x09 from "@/assets/christmas-2019/09.jpg";
import x10 from "@/assets/christmas-2019/10.jpg";

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** Short visible caption. Describes only what the photograph shows. */
  caption?: string;
  /** CSS object-position for crops. */
  focus?: string;
};

// The Christmas celebration of 8 December 2019 (phone photos, from unitedchurchhamburg.com).
const xmasAlt = [
  "Children in colourful clothes gathered at the front of the church beside the Christmas tree",
  "A woman in a green dress and head wrap speaking into a microphone among the congregation",
  "The congregation seated in rows during the Christmas service",
  "A woman with a microphone leading the congregation beside the Christmas tree",
  "Women in traditional dress kneeling and celebrating during the service",
  "The congregation standing and worshipping in the decorated church hall",
  "Members of the congregation worshipping, some seated and some standing",
  "A woman singing with a microphone, surrounded by members of the congregation",
  "Children and young people singing at the front of the church",
  "A girl speaking into a microphone in front of a row of children and young people",
];

export const christmas2019: Photo[] = [x01, x02, x03, x04, x05, x06, x07, x08, x09, x10].map((src, i) => ({
  src,
  alt: xmasAlt[i] ?? "The Christmas celebration, December 2019",
}));
