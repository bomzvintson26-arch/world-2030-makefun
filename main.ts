// Writes the 2030 prediction to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "By 2030, my fridge will judge my midnight snacks, my car will refuse traffic, and my phone battery will still die before dinner.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
