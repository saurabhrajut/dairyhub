// Permanent mobile overflow guard (docs/mobile-qa.md).
// Fails if a future change reintroduces the patterns that caused the
// mobile right-side gap / keyboard overlap. Run: npm run check:mobile
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const banned = [
  { re: /\bw-screen\b|\bmax-w-screen\b/, why: "100vw includes scrollbar/safe-area -> side gap; use w-full/max-w-full" },
  { re: /calc\(100vw/, why: "dialog capped narrower than screen -> right-side gap" },
  { re: /w-\[\d+vw\]/, why: "vw width -> use w-full (mobile) or w-[95%] (sm:)" },
  { re: /\[\d+vh\]|\bh-screen\b|\bmin-h-screen\b/, why: "vh ignores mobile browser bar/keyboard -> use dvh" },
];
const skip = /page\.backup\.tsx$|\.orig$/;
let bad = 0;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx|css)$/.test(name) && !skip.test(p)) {
      readFileSync(p, "utf8").split("\n").forEach((line, i) => {
        if (line.trim().startsWith("//") || line.trim().startsWith("*") || line.includes("NEVER cap")) return;
        for (const b of banned) if (b.re.test(line)) { console.log(`${p}:${i + 1} ${b.why}\n  ${line.trim().slice(0, 140)}`); bad++; }
      });
    }
  }
}
walk("src");
if (bad) { console.error(`\nmobile-overflow-check: ${bad} banned pattern(s)`); process.exit(1); }
console.log("mobile-overflow-check: OK — no w-screen/100vw/vh overflow patterns in src/");
