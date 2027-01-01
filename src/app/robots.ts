import type { MetadataRoute } from "next";
import { church } from "@/content/church";

/** Generated once at build time (also required for the static export). */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${church.url}/sitemap.xml` };
}
