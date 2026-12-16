import { mkdirSync, writeFileSync } from "node:fs";

const entry = `1. For a full 3-litre pot, ladle out 3 cups (750ml) salty broth into a jug; freeze it later as stock. Replace with 3 cups hot unsalted water and stir.
2. Add 2 small diced potatoes, 2 sliced carrots and 1 cup small pasta. Simmer gently 12 minutes, until just tender; add no salt.
3. Stir in juice of half a lemon, or 1 tablespoon vinegar, plus 1 teaspoon sugar. Taste: if still sharp, swap out 1 more cup broth for hot water.
4. Serve in about 15 minutes over unsalted rice or with plain bread, so every bite tastes milder.
Dilution actually removes salt; unsalted bulk, acid and sugar rebalance the rest.`;

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry + "\n");
console.log(entry);
