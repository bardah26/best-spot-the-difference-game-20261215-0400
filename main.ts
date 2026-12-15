// Twin Harbor — Spot the Difference
// Entry program for make.fun bounty best-spot-the-difference-game-20261215-0400.
// Copies the static game and its screenshots into the output directory and
// writes dossier.json via the kit's buildDossier helper. Node 22, stdlib only,
// no network access. Deterministic: same inputs, same outputs.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const gameDir = path.join(repoRoot, "game");
const screenshotsDir = path.join(repoRoot, "screenshots");

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function emptyDir(dir) {
  // Never remove the output directory itself (the grader may mount it
  // read-only at the top level); only clear what is inside it.
  fs.mkdirSync(dir, { recursive: true });
  for (const entry of fs.readdirSync(dir)) {
    fs.rmSync(path.join(dir, entry), { recursive: true, force: true });
  }
}

function copyTree(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  if (!fs.existsSync(src)) return 0;
  let copied = 0;
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copied += copyTree(from, to);
    else if (entry.isFile()) {
      fs.copyFileSync(from, to);
      copied += 1;
    }
  }
  return copied;
}

async function buildAndWriteDossier() {
  const kit = await import("./vendor/makefun-game.ts");
  const buildDossier = kit.buildDossier ?? kit.default;
  if (typeof buildDossier !== "function") {
    throw new Error("vendor/makefun-game.ts does not export buildDossier");
  }
  // Kit signature: buildDossier(outputDir, caps) reads game/ and
  // screenshots/ under the OUTPUT directory (already copied there by main)
  // and returns the finished dossier as raw bytes or a string. Write that
  // return value exactly as-is: JSON.stringify would turn a byte array
  // into a giant array of numbers, and an added newline would break the
  // grader's byte-for-byte comparison.
  const dossier = await buildDossier(outputDir, caps);
  const dossierPath = path.join(outputDir, "dossier.json");
  fs.writeFileSync(
    dossierPath,
    dossier instanceof Uint8Array ? Buffer.from(dossier) : String(dossier),
  );
  return dossierPath;
}

async function main() {
  if (!fs.existsSync(path.join(gameDir, "index.html"))) {
    throw new Error("game/index.html is missing — nothing to enter");
  }
  emptyDir(outputDir);
  const gameFiles = copyTree(gameDir, path.join(outputDir, "game"));
  const shotFiles = copyTree(screenshotsDir, path.join(outputDir, "screenshots"));
  const dossierPath = await buildAndWriteDossier();
  console.log(
    `Twin Harbor: copied ${gameFiles} game file(s) and ${shotFiles} screenshot(s) ` +
      `to ${outputDir}; dossier written to ${dossierPath}`,
  );
}

main().catch((err) => {
  console.error(`Twin Harbor entry failed: ${err?.message ?? err}`);
  process.exitCode = 1;
});
