#!/usr/bin/env node
/**
 * Windows packaging for Octopus OS.
 * Produces a development-ready Electron layout and guidance for full installers.
 *
 * Usage:
 *   npm run package:win
 *
 * Full electron-builder integration can be added later; this gives every Windows
 * user a working path today.
 */

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const appRoot = path.resolve(__dirname, "..");
const buildRoot = path.join(appRoot, "build");
const winRoot = path.join(buildRoot, "win-unpacked");

function run(cmd, args, opts = {}) {
  console.log(`> ${cmd} ${args.join(" ")}`);
  const result = spawnSync(cmd, args, { cwd: appRoot, stdio: "inherit", shell: true, ...opts });
  if (result.status !== 0) {
    throw new Error(`${cmd} failed with status ${result.status}`);
  }
}

console.log("Octopus OS — Windows packaging");
console.log("==============================");

// 1. Ensure renderer is built
run("npm", ["run", "build"]);

// 2. Rebuild natives (graceful on Windows)
try {
  run("npm", ["run", "rebuild:native"]);
} catch (e) {
  console.warn("Native rebuild had issues (expected on first Windows setup). Continuing...");
}

// 3. Prepare a simple unpacked layout that can be launched with electron
fs.rmSync(winRoot, { recursive: true, force: true });
fs.mkdirSync(winRoot, { recursive: true });

const items = ["dist", "electron", "package.json", "schemas", "distribution"];
for (const item of items) {
  const src = path.join(appRoot, item);
  const dest = path.join(winRoot, item);
  if (fs.existsSync(src)) {
    fs.cpSync(src, dest, { recursive: true });
  }
}

// Copy node_modules essentials (minimal set)
const essentials = ["@noble/hashes", "ajv", "node-pty", "ws"];
for (const dep of essentials) {
  const src = path.join(appRoot, "node_modules", dep);
  if (fs.existsSync(src)) {
    fs.cpSync(src, path.join(winRoot, "node_modules", dep), { recursive: true });
  }
}

console.log("");
console.log("Windows layout prepared at:");
console.log(`  ${winRoot}`);
console.log("");
console.log("To launch (dev or this layout):");
console.log("  npm run dev:electron");
console.log("");
console.log("Next: add electron-builder for a proper .exe installer / portable build.");
console.log("See WINDOWS.md for full setup instructions.");
