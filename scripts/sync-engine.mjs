// Copies the rules engine, the AI players and the trained network from a checkout of the game repo,
// unchanged, so this page plays by exactly the same code: node scripts/sync-engine.mjs ../guandan-repo
import { copyFile } from "node:fs/promises";
import { join } from "node:path";

const FILES = ["engine.js", "scorebook.js", "expert-ai.js", "neural-ai.js", "neural-features.js", "neural-weights.js"];

const gameRepo = process.argv[2] ?? "../guandan-repo";
await Promise.all(FILES.map((file) => copyFile(join(gameRepo, "dist", file), join("src/engine", file))));
console.log(`Copied ${FILES.length} files from ${gameRepo}/dist to src/engine.`);
