// Builds the fully static site into dist/ (for drag-and-drop hosting, e.g. Netlify Drop).
// Usage: npm run build:static
import { spawnSync } from "node:child_process";
import { copyFileSync, cpSync, existsSync, readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

const r = spawnSync("npx", ["next", "build"], { stdio: "inherit", shell: true, env: { ...process.env, STATIC_EXPORT: "1" } });
if (r.status !== 0) process.exit(r.status ?? 1);
if (existsSync("dist")) rmSync("dist", { recursive: true, force: true });
cpSync("out", "dist", { recursive: true });
rmSync("out", { recursive: true, force: true });

// Next.js 16 writes route payloads for link prefetching as "<page>/__next.<segment>/__PAGE__.txt" but the
// browser requests "<page>/__next.<segment>.__PAGE__.txt". Write the flat name too, so static hosts find it.
let fixed = 0;
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      const flatten = (sub, prefix) => {
        for (const f of readdirSync(sub)) {
          const p = join(sub, f);
          if (statSync(p).isDirectory()) flatten(p, `${prefix}.${f}`);
          else {
            const target = join(dir, `${prefix}.${f}`);
            if (!existsSync(target)) {
              copyFileSync(p, target);
              fixed++;
            }
          }
        }
      };
      flatten(full, name);
    }
    walk(full);
  }
};
walk("dist");
console.log(`Prefetch payloads flattened: ${fixed}`);
console.log("\nStatic site written to dist/");
