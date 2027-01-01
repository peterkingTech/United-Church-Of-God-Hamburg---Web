import type { MetadataRoute } from "next";
import { church } from "@/content/church";

/** Generated once at build time (also required for the static export). */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/good-news", "/community", "/visit", "/impressum", "/datenschutz"].map((path) => ({
    url: `${church.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path === "/impressum" || path === "/datenschutz" ? 0.3 : 0.8,
  }));
}
