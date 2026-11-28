// Bargain Beacon — hand-in program (Node 22, standard library only).
//
// The site is the plain static files in this directory's app/ folder:
// index.html, a stylesheet, and two small ES modules holding the deals
// and the search/filter/sort logic. Nothing is built, nothing loads over
// the network, and every deal links out to its store.
//
// This program hands the site in: it copies app/ and screenshots/ from
// beside this file into /output and writes /output/dossier.json, the
// summary the judge reads (screenshots, first-load files and bytes, and
// the site's source), using the vendored make.fun library. The library
// file vendor/makefun-frontend.ts is the kit's copy, unchanged: the
// scorer rebuilds the dossier with its own copy and compares the two
// byte for byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for
// /output, for example:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly rather than handing in an empty site.
if (!existsSync(join(here, "app", "index.html"))) {
  throw new Error("app/index.html is missing next to main.ts");
}
if (!existsSync(join(here, "vendor", "makefun-frontend.ts"))) {
  throw new Error("vendor/makefun-frontend.ts is missing next to main.ts");
}

mkdirSync(outDir, { recursive: true });
cpSync(join(here, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// The gate's own caps: at most 4 screenshots, each at most 256 KiB;
// at most 993 files and directories in app/, at most 16 MiB of app
// files; the dossier text is capped at 160 KiB.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
