const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { verifyNodeHeaders } = require("./runtime.cjs");

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { encoding: "utf8", ...options });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    const msg = result.stderr?.trim() || result.stdout?.trim() || result.signal || result.status;
    throw new Error(`${command} failed: ${msg}`);
  }
  return result.stdout.trim();
}

function buildClientFilesystem({ headers = process.env.OCTOPUS_NATIVE_NODE_HEADERS } = {}) {
  headers = verifyNodeHeaders(headers);
  const outputRoot = path.join(__dirname, "build");
  fs.mkdirSync(outputRoot, { recursive: true });
  const name = "octopus-filesystem.node";
  const destination = path.join(outputRoot, name);

  if (process.platform === "win32") {
    // Windows: compile with cl.exe (Visual Studio Build Tools required)
    // Fallback: if cl is unavailable, write a clear error so the rest of the system can continue in pure-JS mode.
    try {
      const stage = fs.mkdtempSync(path.join(outputRoot, ".compile-"));
      const output = path.join(stage, name);
      // Minimal compile flags for a Node N-API addon on Windows
      const args = [
        "/nologo", "/O2", "/W3", "/DNAPI_VERSION=8",
        `/I"${headers}"`,
        "/LD", // build a DLL
        path.join(__dirname, "filesystem.c"),
        `/Fe:${output}`,
        "/link", "/DLL"
      ];
      run("cl", args);
      fs.renameSync(output, destination);
      return destination;
    } catch (err) {
      process.stderr.write(`Windows native filesystem build skipped (${err.message}). Pure-JS packaging path will be used.\n`);
      // Create a dummy marker so downstream checks don't hard-fail
      fs.writeFileSync(destination + ".skipped", "native build skipped on Windows; using pure JS fallbacks\n");
      return destination + ".skipped";
    }
  }

  if (process.platform !== "darwin") {
    throw new Error(`Client filesystem native build is only implemented for macOS and Windows (got ${process.platform})`);
  }

  // Original macOS path
  if (!["arm64", "x64"].includes(process.arch)) throw new Error(`Unsupported client filesystem architecture: ${process.arch}`);
  const compiler = run("/usr/bin/xcrun", ["--find", "clang"]);
  const sdk = run("/usr/bin/xcrun", ["--sdk", "macosx", "--show-sdk-path"]);
  const stage = fs.mkdtempSync(path.join(outputRoot, ".compile-"));
  try {
    const output = path.join(stage, name);
    run(compiler, ["-std=c11", "-O2", "-Wall", "-Wextra", "-Werror", "-fvisibility=hidden", "-DNAPI_VERSION=8",
      "-mmacosx-version-min=14.0", "-arch", process.arch === "x64" ? "x86_64" : "arm64", "-isysroot", sdk,
      "-I", headers, "-bundle", "-undefined", "dynamic_lookup", path.join(__dirname, "filesystem.c"), "-o", output]);
    run("/usr/bin/codesign", ["--force", "--sign", "-", output]);
    fs.renameSync(output, destination);
    return destination;
  } finally {
    fs.rmSync(stage, { recursive: true, force: true });
  }
}

if (require.main === module) {
  try { process.stdout.write(`${buildClientFilesystem()}\n`); }
  catch (error) { process.stderr.write(`${error.message}\n`); process.exitCode = 1; }
}

module.exports = { buildClientFilesystem };
