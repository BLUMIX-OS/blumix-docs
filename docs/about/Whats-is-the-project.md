# BLUMIX — An Operating System Ecosystem for the SNES

## Overview

**BLUMIX** is an operating system and a suite of tools designed to work together as an integrated ecosystem for the Super Nintendo Entertainment System (SNES).

The project's primary goal is to transform the SNES into a *dumb terminal*, allowing it to interact with the BLUMIX operating system running on a server. An ESP32 acts as an intermediary, handling communication between the console and the server.

This architecture connects the SNES hardware to a server-side operating system, enabling the console to function as a client within a larger computing environment.

## Name Origin

The name **BLUMIX** originates from a combination of the first letters of its creators' names, Bruno and Luis.

- **B** — Bruno
- **L** — Luis
- **U** — Unix
- **MIX** — Derived from MINIX, which serves as the project's primary foundation.

The name reflects the project's inspiration from Unix-like operating systems and its collaborative origins.

## Architecture

BLUMIX is divided into three main components:

1. **BLUMIX Server** — The server-side operating system responsible for providing the computing environment.
2. **BLUMIX ESP** — The ESP32-based hardware interface responsible for communication between the SNES and the server.
3. **BLUMIX SNES** — The SNES-side software responsible for operating as a terminal and interacting with the server.

## Repositories and Responsibilities

### 1. `blumix`

**Description:** Server kernel source tree for SNES.

- **Primary contributor:** LuisOtavio (`LuisOtavio13`)
- **Main responsibilities:** Server-side operating system and kernel development.
- **Primary maintainer:** To be formally designated.

### 2. `blumix-esp`

**Description:** ESP32 hardware interface for communication between SNES and BLUMIX server.

- **Contributors:** BrunoRNS and LuisOtavio (`LuisOtavio13`)
- **Main responsibilities:** ESP32 firmware, hardware interfacing, and communication between the console and the server.
- **Primary maintainer:** To be formally designated.

### 3. `blumix-snes`

**Description:** SNES terminal for BLUMIX OS.

- **Primary contributor:** BrunoRNS
- **Main responsibilities:** SNES-side software and terminal implementation.
- **Primary maintainer:** To be formally designated.

## Project Creators

- **Bruno (BrunoRNS)**
- **Luis (LuisOtavio)**

Both contribute to the development of the BLUMIX ecosystem, with responsibilities distributed across its different components.

---

**BLUMIX — Bringing Unix-inspired computing to the Super Nintendo.**
