import type { MetadataRoute } from "next";
import { church } from "@/content/church";

/** Generated once at build time (also required for the static export). */
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: church.fullName,
    short_name: "Grace Arena",
    description: church.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f7f2ea",
    theme_color: "#0e1330",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
