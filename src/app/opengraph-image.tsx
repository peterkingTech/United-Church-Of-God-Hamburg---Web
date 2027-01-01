import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Generated once at build time (also required for the static export). */
export const dynamic = "force-static";

export const alt = "United Church of God · Grace Arena Hamburg: “That He might have the pre-eminence in all things.”";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share preview: the words on the left, the choir (background removed) on the right, on black. */
export default async function OpengraphImage() {
  const choir = await readFile(join(process.cwd(), "src/assets/og/choir.png"));
  const choirSrc = `data:image/png;base64,${choir.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0a0a0a" }}>
        <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, display: "flex", backgroundImage: "radial-gradient(70% 90% at 78% 40%, rgba(255,255,255,0.14), rgba(255,255,255,0) 70%)" }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={choirSrc} alt="" width={560} height={430} style={{ position: "absolute", right: 30, bottom: 0, width: 560, height: 430, objectFit: "contain" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px", gap: 26, width: 640 }}>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 5, color: "#c2a878", textTransform: "uppercase" }}>United Church of God · Grace Arena Hamburg</div>
          <div style={{ display: "flex", fontSize: 60, lineHeight: 1.02, color: "#ffffff", fontWeight: 700, letterSpacing: -2 }}>That He might have the pre-eminence in all things.</div>
          <div style={{ display: "flex", fontSize: 18, letterSpacing: 4, color: "#a8a8a8", textTransform: "uppercase" }}>Colossians 1:18</div>
        </div>
      </div>
    ),
    size,
  );
}
