# Lab Hub

> Personal engineering portfolio — one place to discover, track, and navigate all projects and repositories.

**Owner:** [NghiaLio](https://github.com/NghiaLio)  
**Last updated:** `2026-12-08`

---

## Dashboard

| Project | Category | Status | Stack / Focus | Repositories |
|---|---|---|---|---|
| [mPOS](#mpos) | Product | 🟢 Active | Dart (Flutter) · Go · POS Hardware / IoT | 2 (`PosApp-v2`, `PosApp-v2-Server`) |
| [Payment Gateway](#payment-gateway) | Product | 🟢 Active | Go · PostgreSQL · Docker | 1 (`Payment-Gateway`) |
| [TicketShell](#ticketshell) | Product | 🟢 Active | Dart (Flutter) · Backend · eKYC | 2 (`TicketShell`, `Kryton_server`) |
| [Financy App](#financy-app) | Product | 🟢 Active | Dart (Flutter) · Go · Personal Finance | 2 (`Financy_app`, `Backend-Financy-App-New`) |
| [Vocabulary App](#vocabulary-app) | Product | 🟡 Planning | TypeScript · Kotlin · Spaced Repetition | 2 (`learning_english`, `Dictionary-app`) |
| [Billiard Club v2](#billiard-club-v2) | Product | 🔵 Paused | Dart (Flutter Desktop) | 1 (`billiard_club_v2`) |
| [Policies Website](#policies-website) | Product | 🟢 Active | JavaScript · App Store Policies | 1 (`policies_website`) |
| [SmartCard](#smartcard--smart-campus-card) | Academic | 🟢 Active | Dart (Flutter) · Java Card · PostgreSQL | 1 (`Student_Card_Mobile`) |
| [Quiz System](#quiz-system) | Academic | 🔵 Paused | Java · JavaScript | 2 (`Backend-Quiz-`, `Fron`) |
| [GPA Calculator](#gpa-calculator) | Academic | 🔵 Paused | JavaScript | 1 (`GPA-Calculator`) |
| [NFC CCCD SDK](#nfc-cccd-sdk) | Research & R&D | 🟡 Planning | Dart (Flutter) · NFC · Android / iOS | 1 (`NFC_CCCD_Reader`) |
| [SmartHome IoT](#smarthome-iot) | Research & R&D | 🔵 Paused | C (ESP-IDF) · Dart (Flutter) | 2 (`IOT-SMARTHOME`, `Mobile-IOT-SmartHome`) |
| [ESP32 LED & Embedded](#esp32-led--embedded) | Research & R&D | 🔵 Paused | C (ESP-IDF) · Python · HTML | 3 (`esp-idf-led-mode-control`, `Embeded-Service`, `App-control-led-mode-esp32`) |
| [Unity Fighting Game](#unity-fighting-game) | Experiments & Learning | ⚪ Learning | Unity · 2D · Pixel Art | `TBD` |
| [2D Games & Prototypes](#2d-games--prototypes) | Experiments & Learning | ⚪ Learning | Dart (Flutter Flame) · Java | 3 (`fighting_game`, `Game_2D_Flutter`, `Roge_box_android_studio`) |
| [Other Learning Apps](#other-learning-apps) | Experiments & Learning | ⚪ Learning | Dart · C | 7 repos |

**Status legend:** 🟢 Active · 🟡 Planning · 🔵 Paused · ⚪ Learning · ⚫ Archived

---

## Products

### mPOS

A point-of-sale and payment application integrating mobile workflows, backend services, and IoT hardware devices.

**Category:** Product · **Status:** 🟢 Active · **Stack:** Dart (Flutter), Go, IoT Hardware

| Component | Repository | Visibility | Description |
|---|---|---|---|
| Mobile | [`PosApp-v2`](https://github.com/NghiaLio/PosApp-v2) | Private | Flutter POS & payment app with IoT hardware integration |
| Backend | [`PosApp-v2-Server`](https://github.com/NghiaLio/PosApp-v2-Server) | Private | Go backend API and business logic |
| Web | `TBD` | — | Web administration portal |
| Infrastructure | `TBD` | — | Deployment and environment configuration |

**Current focus:** POS workflows, printer/IoT device integration, payment flows, and deployment architecture.

### Payment Gateway

Internal wallet and transaction service built with Go, PostgreSQL, double-entry ledger, outbox dispatcher, SePay deposits, and multi-tenant support.

**Category:** Product · **Status:** 🟢 Active · **Stack:** Go, PostgreSQL, Docker

| Component | Repository | Visibility | Description |
|---|---|---|---|
| Backend | [`Payment-Gateway`](https://github.com/NghiaLio/Payment-Gateway) | Private | Go transaction & wallet gateway service |

### TicketShell

A ticketing application applying eKYC verification workflows.

**Category:** Product · **Status:** 🟢 Active · **Stack:** Dart (Flutter), Backend

| Component | Repository | Visibility | Description |
|---|---|---|---|
| Mobile | [`TicketShell`](https://github.com/NghiaLio/TicketShell) | Private | Flutter ticketing app with eKYC flow |
| Backend | [`Kryton_server`](https://github.com/NghiaLio/Kryton_server) | Private | Backend API for TicketShell |

### Financy App

A personal expense-tracking application with a Go backend designed for API optimization, security, and AI integration.

**Category:** Product · **Status:** 🟢 Active · **Stack:** Dart (Flutter), Go

| Component | Repository | Visibility | Description |
|---|---|---|---|
| Mobile | [`Financy_app`](https://github.com/NghiaLio/Financy_app) | Public | Personal finance mobile app |
| Backend | [`Backend-Financy-App-New`](https://github.com/NghiaLio/Backend-Financy-App-New) | Private | Go backend API |

### Vocabulary App

A personal vocabulary-learning platform with dictionary lookup, optional AI assistance, quizzes, and spaced repetition.

**Category:** Product · **Status:** 🟡 Planning · **Stack:** TypeScript, Kotlin, Spaced Repetition

| Component | Repository | Visibility | Description |
|---|---|---|---|
| Web / Main app | [`learning_english`](https://github.com/NghiaLio/learning_english) | Public | TypeScript English learning application |
| Mobile (Dictionary) | [`Dictionary-app`](https://github.com/NghiaLio/Dictionary-app) | Public | Kotlin dictionary application |
| Backend | `TBD` | — | API and learning/review logic |

### Billiard Club v2

Desktop management application for billiard clubs (Windows, macOS, Linux).

**Category:** Product · **Status:** 🔵 Paused · **Stack:** Dart (Flutter Desktop)

| Component | Repository | Visibility | Description |
|---|---|---|---|
| Desktop | [`billiard_club_v2`](https://github.com/NghiaLio/billiard_club_v2) | Public | Cross-platform desktop management app |

### Policies Website

Static/web site hosting Privacy Policy pages for published mobile applications.

**Category:** Product · **Status:** 🟢 Active · **Stack:** JavaScript

| Component | Repository | Visibility | Description |
|---|---|---|---|
| Web | [`policies_website`](https://github.com/NghiaLio/policies_website) | Public | App privacy policy pages |

---

## Academic

### SmartCard — Smart Campus Card

A school-focused student application integrating a virtual Java Card system. The Java Card simulator is planned as a separate service; NTAG support is an optional extension.

**Category:** Academic · **Status:** 🟢 Active · **Stack:** Dart (Flutter), Next.js, Java Card, PostgreSQL

| Component | Repository | Visibility | Description |
|---|---|---|---|
| Mobile | [`Student_Card_Mobile`](https://github.com/NghiaLio/Student_Card_Mobile) | Public | Student mobile application |
| Web | `TBD` | — | Administration / web portal |
| Backend | `TBD` | — | Main backend API |
| Simulator | `TBD` | — | Virtual Java Card simulator service |
| Infrastructure | `TBD` | — | Local development and deployment configuration |

**Current focus:** Student mobile app, virtual card operations, simulator REST contract, and session management.

### Quiz System

Online multiple-choice examination system.

**Category:** Academic · **Status:** 🔵 Paused · **Stack:** Java, JavaScript

| Component | Repository | Visibility | Description |
|---|---|---|---|
| Backend | [`Backend-Quiz-`](https://github.com/NghiaLio/Backend-Quiz-) | Private | Java backend for online quiz system |
| Web | [`Fron`](https://github.com/NghiaLio/Fron) | Private | Frontend web application |

### GPA Calculator

Web application for calculating student GPA.

**Category:** Academic · **Status:** 🔵 Paused · **Stack:** JavaScript

| Component | Repository | Visibility | Description |
|---|---|---|---|
| Web | [`GPA-Calculator`](https://github.com/NghiaLio/GPA-Calculator) | Public | GPA calculation web app |

---

## Research & R&D

### NFC CCCD SDK

A cross-platform SDK exploration for reading Vietnamese identity-card (CCCD) data over NFC.

**Category:** Research & R&D · **Status:** 🟡 Planning · **Stack:** Dart (Flutter), Android Kotlin, iOS Swift

| Component | Repository | Visibility | Description |
|---|---|---|---|
| Flutter SDK / Prototype | [`NFC_CCCD_Reader`](https://github.com/NghiaLio/NFC_CCCD_Reader) | Private | Flutter NFC CCCD reader implementation |
| Android | `TBD` | — | Native Kotlin implementation |
| iOS | `TBD` | — | Native Swift implementation |

### SmartHome IoT

SmartHome hardware firmware and mobile controller.

**Category:** Research & R&D · **Status:** 🔵 Paused · **Stack:** C (ESP-IDF), Dart (Flutter)

| Component | Repository | Visibility | Description |
|---|---|---|---|
| Firmware | [`IOT-SMARTHOME`](https://github.com/NghiaLio/IOT-SMARTHOME) | Public | ESP-IDF hardware firmware |
| Mobile | [`Mobile-IOT-SmartHome`](https://github.com/NghiaLio/Mobile-IOT-SmartHome) | Public | Flutter IoT mobile app |

### ESP32 LED & Embedded

Embedded experiments with ESP32 LED control, web UI, and Python embedded service.

**Category:** Research & R&D · **Status:** 🔵 Paused · **Stack:** C (ESP-IDF), Python, HTML

| Component | Repository | Visibility | Description |
|---|---|---|---|
| Firmware | [`esp-idf-led-mode-control`](https://github.com/NghiaLio/esp-idf-led-mode-control) | Public | ESP32 LED mode controller |
| Web UI | [`App-control-led-mode-esp32`](https://github.com/NghiaLio/App-control-led-mode-esp32) | Private | Web interface for ESP32 LED control |
| Service | [`Embeded-Service`](https://github.com/NghiaLio/Embeded-Service) | Private | Python embedded service |

---

## Experiments & Learning

### Unity Fighting Game

A 2D fighting-game learning project focused on Unity gameplay systems, character actions, and pixel-art assets.

**Category:** Experiments & Learning · **Status:** ⚪ Learning · **Stack:** Unity, 2D, Pixel Art

| Component | Repository | Visibility | Description |
|---|---|---|---|
| Game | `TBD` | — | Unity project |

### 2D Games & Prototypes

2D game experiments in Flutter Flame and Android Java.

**Category:** Experiments & Learning · **Status:** ⚪ Learning · **Stack:** Dart (Flutter Flame), Java

| Component | Repository | Visibility | Description |
|---|---|---|---|
| Fighting Game (Flutter) | [`fighting_game`](https://github.com/NghiaLio/fighting_game) | Public | Flutter fighting game prototype |
| ROGE_BOX (Flutter Flame) | [`Game_2D_Flutter`](https://github.com/NghiaLio/Game_2D_Flutter) | Private | 2D game built with Flutter Flame |
| Roge Box (Android) | [`Roge_box_android_studio`](https://github.com/NghiaLio/Roge_box_android_studio) | Public | Android Studio Java game |

### Other Learning Apps

| Repository | Visibility | Stack | Description |
|---|---|---|---|
| [`Todo-list-Sport`](https://github.com/NghiaLio/Todo-list-Sport) | Public | Dart | Sport todo list app |
| [`Animal-todo-healthcare`](https://github.com/NghiaLio/Animal-todo-healthcare) | Public | Dart | Pet healthcare todo app |
| [`edit-video-app`](https://github.com/NghiaLio/edit-video-app) | Public | Dart | Video editor app |
| [`TRailer-movie`](https://github.com/NghiaLio/TRailer-movie) | Public | Dart | Movie trailer app |
| [`Zipo-App`](https://github.com/NghiaLio/Zipo-App) | Public | Dart | Flutter app |
| [`the-movie-app`](https://github.com/NghiaLio/the-movie-app) | Public | Dart | Movie discovery app |
| [`Driver`](https://github.com/NghiaLio/Driver) | Public | C | C driver / systems practice |

---

## Archived

No archived projects yet. When a project is retired, move its section here and update its status to `⚫ Archived`.

---

## Repository conventions

- Repository naming for new repos: `<project>-<component>`; use a clear suffix such as `-mobile`, `-web`, `-backend`, `-simulator`, or `-infrastructure`.
- Add a project topic to every repository: `project-mpos`, `project-smartcard`, `project-nfc-cccd-sdk`, etc.
- Add a component topic where useful: `component-mobile`, `component-backend`, `component-web`, `component-simulator`, `component-infrastructure`.
- Add technology topics: `flutter`, `dart`, `golang`, `java`, `nextjs`, `typescript`, `postgresql`, `esp-idf`.
- Keep repositories independent. Do not split every backend module into a separate repository unless it has an independent lifecycle, deployment, or release process.
- Keep secrets, credentials, production data, and personal data out of Git.

See [`standards/repository-standard.md`](standards/repository-standard.md) and [`standards/git-workflow.md`](standards/git-workflow.md).

---

## Project registry

The structured project inventory is maintained in [`projects/registry.yaml`](projects/registry.yaml). Update it when adding, renaming, or archiving a project or repository.

## How to use this hub

1. Verify repository names and links; replace `TBD` once a new repository is created.
2. Update project status and current focus when they change.
3. Use [`templates/project-section.md`](templates/project-section.md) whenever you start a new project.
4. Add matching GitHub Topics to each repository.

## Deploy to Firebase Hosting

This is a static site, so Firebase Hosting serves the repository root directly; no build step is required.

1. Install the [Firebase CLI](https://firebase.google.com/docs/cli): `npm install -g firebase-tools`.
2. Sign in: `firebase login`.
3. From the repository root, select the Firebase project: `firebase use --add`.
4. Deploy Hosting: `firebase deploy --only hosting`.

The Hosting configuration is in [`firebase.json`](firebase.json). The selected Firebase project is stored locally in `.firebaserc`; do not commit project-specific settings unless they are intended to be shared.

---

*This repository is an index and documentation hub. Source code remains in each project's own repository.*
