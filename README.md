<div align="center">

# MANOJ K

### *Curiosity. Engineered.*

**Software Developer | Full Stack & AI Enthusiast**  
B.Tech Information Technology graduate — 2026 · Saveetha Engineering College · CGPA: 7.91/10  
Member of [M2V Technology](https://m2v-technology.m2vtechnology-co.workers.dev/)

<br />

[![Live Portfolio](https://img.shields.io/badge/LIVE_PORTFOLIO-manoj--portfolio--a1k.pages.dev-17392B?style=for-the-badge&logo=cloudflarepages&logoColor=F1E8DB)](https://manoj-portfolio-a1k.pages.dev/)
[![GitHub](https://img.shields.io/badge/GITHUB-MANOJ23013575-111713?style=for-the-badge&logo=github&logoColor=F1E8DB)](https://github.com/MANOJ23013575)
[![LinkedIn](https://img.shields.io/badge/LINKEDIN-manoj1014-934631?style=for-the-badge&logo=linkedin&logoColor=F1E8DB)](https://www.linkedin.com/in/manoj1014/)
[![Email](https://img.shields.io/badge/EMAIL-manojkesavan046@gmail.com-B49A6C?style=for-the-badge&logo=gmail&logoColor=111713)](mailto:manojkesavan046@gmail.com)

<br />

![React](https://img.shields.io/badge/React_19-17392B?style=flat-square&logo=react&logoColor=F1E8DB)
![TypeScript](https://img.shields.io/badge/TypeScript_5.7-17392B?style=flat-square&logo=typescript&logoColor=F1E8DB)
![Vite](https://img.shields.io/badge/Vite_6-111713?style=flat-square&logo=vite&logoColor=B49A6C)
![Three.js](https://img.shields.io/badge/Three.js_&_R3F-17392B?style=flat-square&logo=threedotjs&logoColor=F1E8DB)
![GSAP](https://img.shields.io/badge/GSAP_3-934631?style=flat-square&logo=greensock&logoColor=F1E8DB)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-111713?style=flat-square&logo=cloudflare&logoColor=B49A6C)

</div>

---

## Overview

This repository powers the personal developer portfolio of **Manoj K** — a full-screen, tactile web experience combining editorial typography (**Cormorant Garamond**, **Manrope**, **Inter**), custom spring-damper physics, real-time 3D WebGL visualization, and physical stationery aesthetics.

Built around a cohesive palette of **Warm Ivory** (`#F1E8DB`), **Deep Forest Green** (`#17392B`), **Rich Terracotta** (`#934631`), **Antique Gold** (`#B49A6C`), **Brushed Silver** (`#B8B9B2`), and **Midnight Charcoal** (`#111713`), every section is engineered as a dedicated `100dvh` scroll-snap canvas with synchronized light and dark studio modes.

> **Explore Live:** [https://manoj-portfolio-a1k.pages.dev/](https://manoj-portfolio-a1k.pages.dev/)

---

## Portfolio Gallery

| Home — *Hero & Hanging Lamp* | About — *Journey & Workspace* |
| :---: | :---: |
| ![Home Section](docs/screenshots/home.png) | ![About Section](docs/screenshots/about.png) |

| Skills — *The Developer Core (3D)* | Projects — *The Project Files* |
| :---: | :---: |
| ![Skills Section](docs/screenshots/skills.png) | ![Projects Section](docs/screenshots/projects.png) |

<div align="center">

| Contact — *Hanging Double ID Card & Correspondence* |
| :---: |
| ![Contact Section](docs/screenshots/contact.png) |

</div>

---

## Interactive Feature Showcase

- **Physics-Based Hanging Lamp & Theme Switch:** A wooden-framed Edison lamp suspended by a braided cord in the top-left corner of the Home section. Dragging the cord downward (or pressing `Enter` / `Space`) toggles Light and Dark modes with damped Hooke's-law spring physics (`requestAnimationFrame`) and `localStorage` persistence.
- **Light & Dark Studio Modes:** Seamless transitions across all five sections between warm ivory daylight (`#F1E8DB`) and a charcoal/forest-green nighttime studio (`#111713` / `#14231D`) illuminated by Edison bulb and champagne-gold accents.
- **Cursor-Tracking Portrait:** Localized eye-mask and iris layers smoothly follow the visitor's pointer using damped `requestAnimationFrame` interpolation while respecting `prefers-reduced-motion`.
- **Interactive 3D Orbital Skills Visualization (*The Developer Core*):** Built with Three.js, React Three Fiber, and Drei (`MeshTransmissionMaterial`), featuring a translucent central sphere, three independently rotating antique-gold orbital rings, and camera-facing SVG-textured technology medallions with 360° orbit, hover inspection, click-to-focus, and responsive bounding-sphere camera framing.
- **Physical Project Dossier Folders (*The Project Files*):** Two tactile PVC/paper engineering folders (forest green and muted terracotta) with cursor perspective tilt, exposed sheets, and brushed-silver paper clips. Clicking opens a full-screen editorial case study with four browsable paper documents and lazy-loaded interactive demonstrations.
- **Elastic Hanging Double ID Card:** A plain forest-green woven SVG lanyard with a stainless-steel swivel clip suspending two overlapping PVC cards (Manoj K's personal card and the rear M2V Technology card). Visitors can grab, stretch, and swing the cards with spring-damper physics, or double-click / press `Enter` to flip the front card 180° to reveal academic credentials.
- **Wax-Seal Private Correspondence Envelope:** An ivory envelope sealed with an embossed `MK` terracotta wax seal. Clicking separates the seal, opens the triangular flap, and slides out a letter form with enquiry categories, validation, and backend-confirmed delivery.

---

## Featured Projects

### 01 · Scalable Smart E-Gate System
**Category:** Artificial Intelligence & Internet of Things  
An intelligent access control system combining computer vision and IoT to automate entry management.
- **Architecture:** Optical Camera → Python Computer Vision Engine → ESP32 / Arduino Relay Bridge → Motorized E-Gate Barrier.
- **Technologies:** `Python` · `Computer Vision` · `ESP32` · `Arduino`
- **Interactive Demo:** Lazy-loaded local hardware simulation inside *Document 04* of the opened project dossier, featuring optical frame scanning, verification telemetry, status LEDs, and animated gate doors.

### 02 · yourRoommate
**Category:** Full Stack Web Development  
A web application designed to help users discover and connect with suitable roommates.
- **Architecture:** React Web App → Google Authentication (Firebase Auth) → Firebase Profile & Matching Queries → WhatsApp Direct Handoff.
- **Technologies & Features:** `React` · `Firebase` · `Google Authentication` · `Roommate matching` · `WhatsApp integration`
- **Interactive Preview:** Synchronized laptop and smartphone interface showcase inside *Document 02* with lifestyle filter chips and sample profiles.

---

## Technical Stack & Architecture

| Layer | Technologies |
| :--- | :--- |
| **Core** | React 19, TypeScript 5.7, Vite 6 |
| **3D & Graphics** | Three.js, React Three Fiber, Drei (`MeshTransmissionMaterial`, `Environment`, `ContactShadows`), SVG |
| **Motion & Physics** | GSAP 3, Custom `requestAnimationFrame` Hooke's-law spring physics, CSS 3D transforms |
| **Typography & Icons** | `@fontsource/cormorant-garamond`, `@fontsource/manrope`, `@fontsource/inter`, `lucide-react` |
| **Deployment** | GitHub + Cloudflare Pages |

### Performance & Accessibility
- **Zero Per-Frame React Re-renders:** Spring physics (Hanging Lamp & Hanging ID Card) mutate DOM/SVG transforms directly and terminate their `requestAnimationFrame` loop once settled.
- **Offscreen Suspension & Lazy Loading:** The 3D WebGL canvas switches to `frameloop="demand"` when offscreen; project demonstrations (`SmartEGateShowcase`, `YourRoommateShowcase`) are code-split via `React.lazy`.
- **Accessibility & Reduced Motion:** Full keyboard navigation (`tablist`, `dialog`, `Escape` dismissal, focus rings), ARIA live announcements, and `useReducedMotion` support for `(prefers-reduced-motion: reduce)`.
- **Non-WebGL Fallback:** Automatic WebGL capability check + `CanvasErrorBoundary` rendering an interactive SVG/CSS orbital fallback.

---

## Project Structure

```text
manoj-portfolio/
├── docs/
│   └── screenshots/              # Captured production screenshots (home, about, skills, projects, contact)
├── public/
│   ├── assets/                   # Portrait, eye masks, lamp, botanical leaves, M2V logo, workspace WebPs
│   ├── resume/
│   │   └── Manoj_K_Resume.pdf    # Original PDF served for View & Download Resume
│   └── favicon.svg               # Custom MK monogram favicon
├── src/
│   ├── components/
│   │   ├── about/                # AboutSection, LiveWorkspace, CoffeeSteam, EducationTimeline, InterestCards
│   │   ├── contact/              # ContactSection, HangingIdCard, CorrespondenceEnvelope, M2VTeamPanel
│   │   ├── projects/             # ProjectsSection, ProjectFolder, ProjectCaseStudy, ProjectArchitectureSvg,
│   │   │                         # SmartEGateShowcase, YourRoommateShowcase, ProjectTechLogos
│   │   ├── skills/               # SkillsSection, DeveloperCoreScene, DeveloperCoreFallback, TechLogos, techSvgTextures
│   │   ├── HangingLamp.tsx       # Elastic cord & Edison bulb dark-mode switch
│   │   ├── HeroSection.tsx       # Home section & full-page scroll-snap shell
│   │   ├── InteractivePortrait.tsx
│   │   ├── MagneticButton.tsx
│   │   ├── Navbar.tsx
│   │   └── ResumeDialog.tsx      # Full-screen PDF preview & download modal
│   ├── config/                   # Typed content modules (heroConfig, aboutConfig, skillsConfig, projectsConfig, contactConfig)
│   ├── hooks/                    # useTheme, useReducedMotion
│   ├── styles/                   # tokens.css, global.css, about.css, skills.css, projects.css, project-files.css, contact.css
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── .env.example                  # Optional VITE_CONTACT_ENDPOINT template
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build production bundle
npm run build

# Preview production build locally
npm run preview
```

To enable automated email delivery on the Private Correspondence form, copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` to your form backend URL (such as Formspree or a Cloudflare Worker).

---

## Cloudflare Pages Deployment

- **Framework preset:** Vite (`React + TypeScript`)
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variable (optional):** `VITE_CONTACT_ENDPOINT`
- **Live URL:** [https://manoj-portfolio-a1k.pages.dev/](https://manoj-portfolio-a1k.pages.dev/)

---

## M2V Technology Collaboration

**M2V Technology** is a three-member collaborative freelance technology team focused on building full-stack web applications, AI-assisted workflows, and digital products.

- **Website:** [https://m2v-technology.m2vtechnology-co.workers.dev/](https://m2v-technology.m2vtechnology-co.workers.dev/)
- **Instagram:** [https://www.instagram.com/m2vtechnology.co/](https://www.instagram.com/m2vtechnology.co/)

---

## Contact

- **Live Portfolio:** [https://manoj-portfolio-a1k.pages.dev/](https://manoj-portfolio-a1k.pages.dev/)
- **GitHub:** [https://github.com/MANOJ23013575](https://github.com/MANOJ23013575)
- **LinkedIn:** [https://www.linkedin.com/in/manoj1014/](https://www.linkedin.com/in/manoj1014/)
- **Email:** [manojkesavan046@gmail.com](mailto:manojkesavan046@gmail.com)
