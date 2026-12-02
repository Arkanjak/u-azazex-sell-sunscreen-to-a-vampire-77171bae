import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A one-line pitch for a nocturnal customer who is tired of missing brunch.
const entry = "Count, SPF 100 turns dawn from a deadline into brunch: one smear and you can stalk the farmers market at noon without becoming the special of the day.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
