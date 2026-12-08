# Windows Support for Octopus OS (ROG / Microsoft Ready)

This fork adds initial Windows compatibility for the desktop client, targeting machines like the ASUS ROG Flow Z13 (Windows 11, high unified memory).

## Status
- Forked from miuuyy/Octopus-SI-OS
- Rust kernel is cross-platform
- Electron client can run on Windows
- Native modules and packaging are being ported

## Building on Windows

### Prerequisites
- Windows 10/11 (tested target: ROG Flow Z13)
- Node.js 24+
- Rust (stable, via rustup)
- Visual Studio Build Tools (for native modules, "Desktop development with C++")
- Git

### Quick start (dev mode)
```powershell
git clone https://github.com/jacksonjp0311-gif/Octopus-SI-OS.git
cd Octopus-SI-OS
cd app
npm ci
npm run rebuild:native
npm run dev:electron
```

### Packaging (coming)
A `package:win` script will produce a portable or installer build using electron-builder once fully wired.

## ROG Notes
The ROG Flow Z13 with 128 GB unified memory is an excellent host for Octopus OS's high-agent counts (100+ parallel agents). The Windows port prioritizes:
- Native module compatibility
- Path handling
- Packaging for local use

## Next steps in this fork
1. Port `app/native/filesystem.c` to Windows APIs
2. Add electron-builder configuration for Windows
3. Ensure node-pty and other natives rebuild cleanly
4. Document full installer path

Contributions welcome. Windows is explicitly called out as upcoming in the original project.
