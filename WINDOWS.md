# Windows Support for Octopus OS

Working Windows path for any Windows 10/11 user.

## Prerequisites
- Windows 10 or 11
- Node.js 24+
- Rust (stable via rustup) — needed for the kernel and CLI
- Visual Studio Build Tools with the "Desktop development with C++" workload (for native modules)
- Git

## Dev mode (recommended starting point)
```powershell
git clone https://github.com/miuuyy/Octopus-SI-OS.git
cd Octopus-SI-OS\app
npm ci
npm run rebuild:native
npm run dev:electron
```

If the native filesystem build is skipped, the rest of the client still runs; packaging features that rely on clone/rename will use pure-JS fallbacks.

## Packaging
```powershell
npm run package:win
```
This prepares a `build/win-unpacked` layout. Launch with `npm run dev:electron` or by pointing Electron at the layout.

A full installer / portable EXE via electron-builder is the next packaging step.

## Current Windows status
- Electron client runs
- Native filesystem module has a Windows compile path (cl.exe) with graceful skip
- Packaging script produces a usable unpacked layout
- Rust kernel and CLI are cross-platform

## Remaining work
- Full Windows API implementations of cloneFile / exclusive rename
- electron-builder configuration for signed installer or portable build
- Windows CI

This is an early but usable contribution toward the Windows support noted in the original project.
