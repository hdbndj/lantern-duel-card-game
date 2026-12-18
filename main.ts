// Lantern Duel — entry point (Node 22.18+, TypeScript run as-is).
// Usage:
//   node main.ts           Copy game/ to out/ and print how to play.
//   node main.ts --check   Verify the deliverable files are present and sane.
import { cpSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const gameDir = join(root, "game");
const indexHtml = join(gameDir, "index.html");

function check(): boolean {
  let ok = true;
  const need: Array<[string, string]> = [
    [indexHtml, "game/index.html (the playable game)"],
    [join(root, "LICENSE"), "LICENSE"],
    [join(root, "README.md"), "README.md (dossier)"],
  ];
  for (const [path, label] of need) {
    const present = existsSync(path) && statSync(path).size > 0;
    console.log(`${present ? "✓" : "✗"} ${label}`);
    ok &&= present;
  }
  if (existsSync(indexHtml)) {
    const html = readFileSync(indexHtml, "utf8");
    const markers: Array<[string, string]> = [
      ["Lantern Duel", "title screen"],
      ["yourHand", "player hand"],
      ["foeHand", "opponent hand"],
      ["Victory", "win screen"],
      ["Defeat", "loss screen"],
    ];
    for (const [needle, label] of markers) {
      const present = html.includes(needle);
      console.log(`${present ? "✓" : "✗"} index.html contains ${label}`);
      ok &&= present;
    }
    const external = /(?:src|href)\s*=\s*"https?:\/\//.test(html);
    console.log(`${external ? "✗" : "✓"} no network requests (fully offline)`);
    ok &&= !external;
  }
  console.log(ok ? "All checks passed." : "Some checks FAILED.");
  return ok;
}

if (process.argv.includes("--check")) {
  process.exit(check() ? 0 : 1);
}

const outDir = join(root, "out");
mkdirSync(outDir, { recursive: true });
cpSync(gameDir, outDir, { recursive: true });
console.log(`Lantern Duel written to ${outDir}`);
console.log("Play it by opening out/index.html (or game/index.html) in a desktop browser.");
console.log("No server, no network, no dependencies — mouse or keyboard (1-7, Space).");
