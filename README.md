# Lab Hub

> Personal engineering portfolio — one place to discover, track, and navigate all projects and repositories.

**Owner:** [NghiaLio](https://github.com/NghiaLio)  
**Last updated:** `2026-12-08`

---

## Dashboard

| Project | Category | Status | Stack / Focus | Repositories |
|---|---|---|---|---|
| [mPOS](#mpos) | Product | 🟢 Active | Flutter · Backend · Web · POS hardware | 4 |
| [SmartCard](#smartcard) | Academic | 🟢 Active | Flutter · Next.js · Java Card · PostgreSQL | 5 |
| [NFC CCCD SDK](#nfc-cccd-sdk) | Research & R&D | 🟡 Planning | Flutter · Android Kotlin · iOS Swift | To define |
| [Vocabulary App](#vocabulary-app) | Product / Experiment | 🟡 Planning | Web · Backend · Spaced repetition | To define |
| [Unity Fighting Game](#unity-fighting-game) | Experiment | ⚪ Learning | Unity · 2D · Pixel art | To define |

**Status legend:** 🟢 Active · 🟡 Planning · 🔵 Paused · ⚪ Learning · ⚫ Archived

---

## Products

### mPOS

A point-of-sale application with mobile workflows, backend services, and device integrations.

| Component | Repository | Description |
|---|---|---|
| Mobile | [`mpos-mobile`](https://github.com/NghiaLio/mpos-mobile) | Flutter POS application |
| Backend | [`mpos-backend`](https://github.com/NghiaLio/mpos-backend) | Backend API and business logic |
| Web | [`mpos-web`](https://github.com/NghiaLio/mpos-web) | Web application / administration |
| Infrastructure | [`mpos-infrastructure`](https://github.com/NghiaLio/mpos-infrastructure) | Deployment, environments, and infrastructure configuration |

**Current focus:** Continue POS workflows, printer/device integration, payment integration, and deployment architecture.

### Vocabulary App

A personal vocabulary-learning platform with import, dictionary lookup, optional AI assistance, quizzes, and spaced repetition.

| Component | Repository | Description |
|---|---|---|
| Main application | `TBD` | Web application |
| Backend | `TBD` | API and learning/review logic |

---

## Academic Projects

### SmartCard — Smart Campus Card

A school-focused student application integrating a virtual Java Card system. The Java Card simulator is a separate service; NTAG support is an optional extension.

| Component | Repository | Description |
|---|---|---|
| Mobile | [`smartcard-mobile`](https://github.com/NghiaLio/smartcard-mobile) | Student mobile application |
| Web | [`smartcard-web`](https://github.com/NghiaLio/smartcard-web) | Administration / web portal |
| Backend | [`smartcard-backend`](https://github.com/NghiaLio/smartcard-backend) | Main backend API |
| Simulator | [`smartcard-simulator`](https://github.com/NghiaLio/smartcard-simulator) | Virtual Java Card simulator service |
| Infrastructure | [`smartcard-infrastructure`](https://github.com/NghiaLio/smartcard-infrastructure) | Local development and deployment configuration |

**Current focus:** Student app, virtual card operations, simulator REST contract, and session management.

---

## Research & R&D

### NFC CCCD SDK

A cross-platform SDK exploration for reading Vietnamese identity-card data over NFC.

| Component | Repository | Description |
|---|---|---|
| Flutter SDK | `TBD` | Public Flutter API / wrapper |
| Android | `TBD` | Native Kotlin implementation |
| iOS | `TBD` | Native Swift implementation |

---

## Experiments & Learning

### Unity Fighting Game

A 2D fighting-game learning project focused on Unity gameplay systems, character actions, and pixel-art assets.

| Component | Repository | Description |
|---|---|---|
| Game | `TBD` | Unity project |

---

## Repository conventions

- Repository naming: `<project>-<component>`; use a clear suffix such as `-mobile`, `-web`, `-backend`, `-simulator`, or `-infrastructure`.
- Add a project topic to every repository: `project-mpos`, `project-smartcard`, etc.
- Add a component topic where useful: `component-mobile`, `component-backend`, `component-web`, `component-simulator`.
- Keep repositories independent. Do not split every backend module into a separate repository unless it has an independent lifecycle, deployment, or release process.
- Keep secrets, credentials, production data, and personal data out of Git.

See [`standards/repository-standard.md`](standards/repository-standard.md) and [`standards/git-workflow.md`](standards/git-workflow.md).

---

## Project registry

The structured project inventory is maintained in [`projects/registry.yaml`](projects/registry.yaml). Update it when adding, renaming, or archiving a project or repository.

## How to use this hub

1. Verify repository names and links; remove rows for repositories you do not create.
2. Update project status and current focus when they change.
3. Add a project section whenever you start a new project.
4. Add matching GitHub Topics to each repository.

---

*This repository is an index and documentation hub. Source code remains in each project's own repository.*
