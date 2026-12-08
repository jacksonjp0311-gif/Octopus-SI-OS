# Windows Support for Octopus OS

Initial Windows compatibility work for the desktop client so any Windows 10/11 user can run Octopus OS.

## Status
- Rust kernel is cross-platform
- Electron client can run on Windows
- Native modules have initial `#ifdef _WIN32` guards (stubs for clone/rename; full Windows API implementations are next)
- Packaging script placeholder added (`npm run package:win`)

## Building on Windows (dev mode)

### Prerequisites
- Windows 10 or 11
- Node.js 24+
- Rust (stable, via rustup)
- Visual Studio Build Tools with the "Desktop development with C++" workload (required for native modules)
- Git

### Quick start
```powershell
git clone https://github.com/miuuyy/Octopus-SI-OS.git
cd Octopus-SI-OS\app
npm ci
npm run rebuild:native
npm run dev:electron
```

(Or clone this fork while the PR is open.)

### Packaging
`npm run package:win` currently prints guidance. Full electron-builder (or equivalent) Windows packaging for an installer / portable EXE is the next step.

## Next steps for full Windows support
1. Implement real Windows versions of `cloneFile` and exclusive directory rename in `app/native/filesystem.c`
2. Add electron-builder (or electron-packager) configuration for Windows targets
3. Verify node-pty and other native deps rebuild cleanly on Windows
4. Add Windows CI and release artifacts

Windows support was noted as upcoming in the original project; this is an early contribution toward it.
