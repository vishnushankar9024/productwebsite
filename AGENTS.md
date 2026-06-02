# AGENTS.md

Guidance for AI agents working in this repository.

## Repository status

This repo (`productwebsite`) currently contains only a root `README.md`. There is no application source, package manifest, Docker setup, CI config, or test suite yet. Lint, test, build, and dev-server commands do not exist until the project is scaffolded.

## Cursor Cloud specific instructions

- **Update script**: No dependency install step is required today. When you add a package manager (for example `package.json`, `requirements.txt`, or `go.mod`), extend the VM update script with the matching install command (`npm install`, `pnpm install`, `uv sync`, etc.).
- **Services**: Nothing to start. There are no required or optional dev services, ports, or databases defined in the repo.
- **VM toolchain**: Cloud Agent VMs include Node.js (v22 via nvm), npm, pnpm, yarn, Python 3.12, and git. Docker is not assumed for this repo until compose or Dockerfiles are added.
- **After scaffolding**: Document the dev server command, default URL/port, and any `.env.example` variables in `README.md` and add a short note here if startup is non-obvious (for example extra processes, proxy, or hot-reload caveats).
