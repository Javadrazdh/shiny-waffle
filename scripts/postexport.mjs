// Keep Next's generated assets accessible on GitHub Pages.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
const outDir = join(process.cwd(), "out");
writeFileSync(join(outDir, ".nojekyll"), "");
console.log("postexport: ensured out/.nojekyll for GitHub Pages");
