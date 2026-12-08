#!/usr/bin/env node
/**
 * Placeholder Windows packaging script for Octopus OS.
 * Target: ASUS ROG Flow Z13 and other Windows 11 machines.
 *
 * Full electron-builder integration coming next.
 * For now, use `npm run dev:electron` after `npm ci` and `npm run rebuild:native`.
 */

const path = require("node:path");
const { spawnSync } = require("node:child_process");

console.log("Octopus OS Windows packaging (ROG / Microsoft port)");
console.log("==============================================");
console.log("This is an initial placeholder.");
console.log("Recommended next steps on your ROG:");
console.log("1. npm ci");
console.log("2. npm run rebuild:native");
console.log("3. npm run dev:electron   # runs the Electron client in development");
console.log("");
console.log("Full installer / portable EXE packaging will be added via electron-builder.");
console.log("See WINDOWS.md at the repo root for the current status.");

process.exit(0);
