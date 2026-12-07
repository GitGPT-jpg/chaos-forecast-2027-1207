// The 2027 Chaos Forecast Open — entry program.
// Writes one forecast line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22+ standard library only. Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Angle: one photographable scene (rent in eggs), one machine quote and
// one banker quote, so the chaos is prices, cash and credit at once.
const LINE =
  "2027: my landlord takes 400 eggs for rent, the ATM says 'try again Tuesday,' and my banker whispers, 'We priced the panic, not the loans.'";

if (LINE.includes("\n")) throw new Error("entry must be one line");
if (LINE.trim() !== LINE) throw new Error("entry must not have leading or trailing spaces");
if (LINE.length < 1 || LINE.length > 140) throw new Error(`entry must be 1-140 chars, got ${LINE.length}`);

writeFileSync(join(outDir, "entry.txt"), LINE + "\n");
console.log(`wrote entry.txt (${LINE.length} chars)`);
