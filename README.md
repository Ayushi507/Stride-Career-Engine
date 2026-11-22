<div align="center">

# ⚡ Stride
### Autonomous AI Career Operating System & In-Browser Application Engine

[![Next.js 16](https://img.shields.io/badge/Next.js-16.3.0%20(Turbopack)-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.0.0-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript 5.9](https://img.shields.io/badge/TypeScript-5.9%20(Strict)-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Chrome Extension](https://img.shields.io/badge/Extension-Manifest%20V3-yellow?style=for-the-badge&logo=googlechrome)](https://developer.chrome.com/docs/extensions/)
[![Prisma 7](https://img.shields.io/badge/Prisma-7%20(LibSQL)-2D3748?style=for-the-badge&logo=prisma)](https://www.prisma.io/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-CSS%20v4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

**Stride** is an autonomous, high-density AI Career Operating System engineered to eliminate the manual friction of the modern hiring market. It couples an intelligent remote job discovery pipeline and 2-stage ATS match scoring engine with **StridePilot**—a high-autonomy Manifest V3 browser extension that executes closed Shadow DOM autofill, dynamic combobox actuation, synthetic resume uploading, and context-grounded AI screening answers.

Co-created and architected by **Ayushi Raj** and **Roushan Kumar**.

[Overview](#-system-architecture) • [Key Capabilities](#-core-capabilities) • [StridePilot Extension](#-stridepilot-browser-extension) • [Tech Stack](#-technical-stack) • [Quickstart](#-quickstart-guide) • [Founders](#-co-founders--architects)

</div>

---

## 🧭 System Architecture

```mermaid
flowchart TD
    subgraph StrideWeb["Stride Web Platform (Next.js 16 + React 19)"]
        Dashboard["Workspace Dashboard\n(High-Density Design Tokens)"]
        Scorer["Match Studio\n(2-Stage ATS Scoring Engine)"]
        ResumeStudio["Single-Page A4 Resume Studio\n(Google XYZ Bullets & ATS Canvas)"]
        LLMRouter["Multi-LLM Routing Cascade\n(Groq 500+ t/s · Gemini · Cerebras · NVIDIA)"]
        DB[(Turso Cloud LibSQL\nPrisma 7 WAL Database)]
    end

    subgraph StridePilot["StridePilot Browser Extension (Manifest V3)"]
        HUD["Closed Shadow DOM HUD\n(#stridepilot-hud-host)"]
        UCDE["Universal Combobox Engine\n(React-Select, Workday, Greenhouse)"]
        SyntheticUpload["Zero-Click Synthetic Uploader\n(DataTransfer & File Injection)"]
        Vault["Smart Q&A Semantic Vault\n(Context-Grounded Answers)"]
    end

    subgraph ATS["Enterprise Job Portals"]
        Greenhouse["Greenhouse"]
        Workday["Workday"]
        Lever["Lever"]
        GoogleCareers["Google Careers"]
        Ashby["Ashby / Others"]
    end

    StrideWeb <--> DB
    StridePilot <-->|"Session Bridge & Sync"| StrideWeb
    StridePilot -->|"Deterministic In-DOM Actuation"| ATS
```

---

## ✨ Core Capabilities

### 1. 🚀 StridePilot: In-Browser Autonomous Application Assistant <a id="-stridepilot-browser-extension"></a>
A production Manifest V3 Chrome extension that acts as your autonomous co-pilot across every tier-1 enterprise job application portal:
- **Closed Shadow DOM HUD (`#stridepilot-hud-host`):** Completely isolated from host-page CSS bleeding, guaranteeing zero style contamination across light and dark portal themes.
- **Universal Combobox Detection Engine (UCDE):** Deterministically navigates, matches, and commits complex virtual-DOM dropdowns (React-Select, Material-UI, Workday select-boxes) without triggering unwanted option-zero overwrites.
- **Zero-Click Synthetic Resume Injection:** Injects clean, recruiter-ready binary PDFs into target file inputs via synthetic `DataTransfer` payloads without popping unprompted downloads to disk.
- **EEOC Dynamic Dependent Resolution:** Autonomous multi-pass execution discovering dynamically mounted demographic fields (e.g., resolving Hispanic/Latino conditions and accurately selecting federal race categories).
- **Grounded AI Screening Oracle:** Context-aware semantic answers synthesized from your actual technical projects, eliminating repetitive buzzwords and preventing hallucinated responses.

### 2. 🎯 Match Studio & Two-Stage ATS Scoring Engine
- **Stage 1 (Deterministic Micro-Filter):** Evaluates posting freshness, seniority bounds, and keyword density in `< 10ms`.
- **Stage 2 (Deep Semantic Evaluation):** Multi-model cascade routing across Groq (`openai/gpt-oss-120b`), Google Cloud Gemini 3.8 Flash, Cerebras, and NVIDIA NIM to compute comprehensive skill-match and role-alignment scores.
- **Persistent Cache:** LibSQL/SQLite persistence delivers sub-5ms score lookups across repeatedly viewed listings.

### 3. 📄 1-Page A4 Resume Studio (`/resume-maker` & `/resume-builder`)
- **4-Tier Vertical Rhythm:** Strict single-page A4 geometry (`210mm x 297mm`) with an 8.5pt readability floor designed around the recruiter 6-second F-pattern gaze scan.
- **Google XYZ Formula Alignment:** Automated bullet transformer: *"Accomplished [X], as measured by [Y], by doing [Z]"*.
- **Canonical Clean Naming:** Downloads standardized recruiter-facing files (`<First_Last>_resume.pdf`) without awkward company tags or noisy uppercase filenames.

### 4. 🎨 High-Density Workspace Design System
- **Curated CSS Tokens:** Custom light & dark design system using refined tokens (`--canvas`, `--surface`, `--ink`, `--line`, `--blue`, `--green`).
- **Ergonomic Keyboard Navigation:** Global navigation shortcuts (`Cmd+K` Command Palette, `Alt+Shift+A` HUD trigger, `J/K` table focus).
- **Responsive Workspace Shell:** Compact rail navigation with full state preservation, zero visual jitter, and smooth Framer Motion transitions.

### 5. 🌐 21-Platform Ingestion Suite (13 Active Tech Platforms)
- Distributed discovery engine featuring 13 active production scrapers on a 3-hour cron schedule + 8 platform normalizers across top tech platforms, open-source fellowships, and remote boards (Greenhouse, Lever, Ashby, Workable, LFX Mentorship, Simplify, HackerNews, Himalayas, Jobicy, BuiltIn).
- SHA-256 canonical deduplication preventing duplicate job occurrences across all ingestion sources.

---

## 🛠️ Technical Stack

| Domain | Technologies |
| :--- | :--- |
| **Frontend Architecture** | React 19, Next.js 16 (App Router + Turbopack), Tailwind CSS v4, Framer Motion, Lucide Icons |
| **Browser Extension** | Chrome Extensions API (Manifest V3), Shadow DOM, Virtual DOM Event Synthesis |
| **Backend & APIs** | Next.js Server Components, Edge Route Handlers, Node.js v26 |
| **Database & ORM** | Prisma 7, LibSQL, Turso Cloud Database (WAL mode) |
| **AI Orchestration** | Groq LPU, Google Cloud Native Gemini, Cerebras, NVIDIA NIM |
| **Security & Privacy** | Session-level tenant isolation, Closed Shadow DOM isolation, PBKDF2/AES-GCM vault security |
| **Testing & Quality** | Vitest (64 test files / 592 tests, 100% passing), TypeScript 5.9 (Strict Mode), Automated DOM Actuation Suites |

---

## ⚡ Quickstart Guide

### Prerequisites
- Node.js `v20.x` or higher (Node v26 supported)
- npm or pnpm
- Google Chrome (for StridePilot extension)

### 1. Clone & Install
```bash
git clone https://github.com/Hey-Astreon/Career_Engine.git
cd Career_Engine
npm install
```

### 2. Configure Environment
Create a `.env` file in the project root:
```env
DATABASE_URL="file:./prisma/dev.db"
NEXTAUTH_SECRET="your-nextauth-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# Multi-LLM API Keys (Add at least one)
GROQ_API_KEY="your-groq-api-key"
GEMINI_API_KEY="your-gemini-api-key"
```

### 3. Initialize Database
```bash
npx prisma db push
npx tsx prisma/seed.ts
```

### 4. Start Development Server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 5. Load StridePilot Chrome Extension
1. Open Google Chrome and navigate to `chrome://extensions/`.
2. Enable **Developer mode** (toggle in the top-right corner).
3. Click **Load unpacked** and select the `extension/` directory from this repository.
4. Navigate to any supported job application (Greenhouse, Lever, Workday) and press `Alt+Shift+A` to launch the StridePilot HUD!

---

## 🧪 Verification & Testing

Execute the comprehensive test suite (64 test files / 592 tests, 100% passing Vitest run) validating ATS parsers, combobox drivers, and synthetic upload engines:
```bash
# Run unit & integration test runner (592 tests across 64 test files)
npm test

# Run strict type checking
npx tsc --noEmit
```

---

## 👩‍💻 Co-Founders & Architects

<div align="center">

| **Ayushi Raj** | **Roushan Kumar** |
| :---: | :---: |
| [@Ayushi507](https://github.com/Ayushi507) | [@Hey-Astreon](https://github.com/Hey-Astreon) |
| **Co-Founder & AI Product Developer** | **Co-Founder & Systems Architect** |
| Frontend Architecture, Design System, StridePilot HUD & Form Actuation | Distributed Pipeline, Backend Infrastructure, Database & Scrapers |

</div>

---

<div align="center">
  <sub>Engineered with precision, technical rigor, and deep devotion to candidate empowerment.</sub>
</div>
