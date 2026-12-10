import { writeFileSync, mkdirSync } from "node:fs";

const recipe = `Baccarat Rouge 540 at Home — an inspired-by blend (not the commercial formula)

CONCENTRATE (~2.5 ml, 54 drops) in a 15 ml amber bottle:
- Saffron infusion 1%: 12 drops — golden, leathery top
- Jasmine absolute: 8 drops
- Cedarwood Virginia: 10 drops + ambroxan 10%: 6 drops — amberwood heart
- Ambergris tincture 3%: 5 drops (or 2 extra drops ambroxan)
- Fir balsam absolute: 6 drops
- Sugar cane absolute (or ethyl maltol 10%): 4 drops
- Oakmoss absolute 10%: 3 drops

BLEND: base first (oakmoss, fir balsam, cedarwood), then heart (ambergris, amberwood), then top (saffron, jasmine). Swirl gently.

DILUTE: 20% extrait — add 10 ml perfumer's alcohol (190 proof). Lighter eau de parfum (15%) — add 14 ml.

MACERATE: seal, keep cool and dark 4 weeks, swirling weekly. Sharp at first; the warm saffron-amber glow blooms from week 2.

WEAR: 1–2 sprays on pulse points; lasts 8+ hours. Patch-test first. Store from heat and light; use within 12 months.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/tmp/makefun-out-baccarat";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, recipe + "\n", "utf8");
