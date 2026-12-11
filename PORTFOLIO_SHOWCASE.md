# Manoj K — Interactive Developer Portfolio Showcase

**Live Portfolio URL:** https://manoj-portfolio-a1k.pages.dev/  
**GitHub Repository:** https://github.com/MANOJ23013575/manoj-portfolio  
**Role:** Software Developer — Full Stack & AI Enthusiast  
**Team Affiliation:** Member of M2V Technology (3-member collaborative freelance technology team)

---

## 1. Professional Introduction & Developer Identity

- **Name:** MANOJ K
- **Primary Title:** Software Developer
- **Subtitle:** Full Stack & AI Enthusiast
- **Status:** Open to Opportunities
- **Summary:** Builds intelligent digital experiences by combining software development, creative design, artificial intelligence, and Internet of Things (IoT).
- **Academic & Internship Highlights:**
  - **B.Tech — Information Technology**, Saveetha Engineering College (2023 – 2026), **CGPA: 7.91**
  - **Diploma in Electrical & Electronics Engineering (EEE)**, Guru Raghavendra Polytechnic College (2019 – 2022), **85%**
  - **Artificial Intelligence Intern**, Retech Solutions Pvt. Ltd., Chennai (June 2024 – July 2024, 30 Days) — contributed to the *Health Monitoring System Using Wearables* project.

---

## 2. Design Philosophy & Colour System

The portfolio is designed around a tactile, physical-editorial aesthetic inspired by luxury stationery, architectural folios, and product-launch staging rather than conventional web templates or dashboards. Across all five full-screen (`100dvh`) scroll-snap sections (`HOME`, `ABOUT`, `SKILLS`, `PROJECTS`, `CONTACT`), the site pairs **Inter**, **Cormorant Garamond** (luxury serif headings), and **Manrope** (clean editorial body text) with an organic paper-grain texture overlay.

### Core Colour Palette
- **Warm Ivory / Cream:** `#F1E8DB` / `#F8EBDD` (daylight editorial canvas and paper surfaces)
- **Deep Forest Green:** `#17392B` / `#14231D` / `#082E20` (primary ink, woven lanyard, and folder/card surfaces)
- **Rich / Muted Terracotta:** `#934631` / `#B9603C` / `#D65A24` (accent highlights, wax seal, and ID card lower band)
- **Antique / Champagne Gold:** `#B49A6C` / `#C9A66B` (orbital rings, hairline separators, and italic serif accents)
- **Midnight Charcoal:** `#111713` (dark-mode base surface)
- **Brushed Silver:** `#B8B9B2` (stainless-steel clip and paper clips)

### Global Navigation & Scroll-Snap Experience
- Persistent top navigation bar (`HOME`, `ABOUT`, `SKILLS`, `PROJECTS`, `CONTACT`) with an animated active underline indicator.
- Smooth full-page vertical scroll-snap (`scroll-snap-type: y mandatory`) with GSAP-timed section transitions (`600–760ms`), wheel-accumulation control, and keyboard navigation (`ArrowUp`, `ArrowDown`, `PageUp`, `PageDown`, `Home`, `End`).

---

## 3. Section-by-Section Visual & Interactive Walkthrough (For AI Video Generation)

### Screen 01 — Home (`HOME`)
- **Visual Composition:**
  - **Left Column:** Status pill (`Open to Opportunities`), large display typography (`MANOJ K`), role line (`Software Developer / Full Stack & AI Enthusiast`), introduction paragraph, action buttons (**Explore Projects**, **View Resume**, **Download Resume**), social icon buttons (LinkedIn, GitHub, Email), and a 3-metric strip (`7.91` CGPA, `2026` Graduation Year, `02` Featured Projects).
  - **Right Visual Stage:** Layered portrait composition featuring a warm terracotta/orange circular backdrop, gently swaying botanical leaves (animated via GSAP), and Manoj K's formal portrait.
- **Interactive Features:**
  - **Cursor-Tracking Interactive Portrait:** Using localized eye-sclera/iris mask layers (`eye-mask-left.png`, `eye-mask-right.png`), Manoj's eyes subtly track the visitor's mouse cursor smoothly with `requestAnimationFrame` damping and reset naturally when the cursor leaves.
  - **Magnetic Buttons & Links:** Primary CTA and social buttons subtly pull toward the cursor on hover.
  - **Resume Preview & Download:**
    - **View Resume** opens a full-screen native `<dialog>` PDF viewer displaying the original `Manoj_K_Resume.pdf`, complete with **Open in New Tab**, **Download Resume**, `Escape` key dismissal, background scroll lock, and a mobile fallback view.
    - **Download Resume** directly downloads the original binary PDF as `Manoj_K_Resume.pdf`.
  - **Interactive Hanging Lamp & Theme Switch:**
    - Positioned at the top-left of the Home screen is a wooden-framed hanging Edison lamp with a braided switch cord and tassel.
    - Visitors grab and pull the cord downward (using mouse or touch) or press `Enter`/`Space` on the switch to toggle between **Light Mode** (warm daylight ivory) and **Dark Mode** (warm Edison bulb room illumination, charcoal `#111713` and muted forest-green `#14231D` surfaces).
    - Releasing the cord triggers damped Hooke's law spring physics (`stiffnessY: 290`, `dampingY: 14.5`, `stiffnessX: 180`, `dampingX: 10.5`) so the cord and tassel swing and settle back naturally. The theme choice persists in `localStorage`.

---

### Screen 02 — About (`ABOUT`)
- **Visual Composition:** Three-column desktop layout plus a four-card expertise row along the bottom.
  - **Left Column:** Interactive developer workspace illustration (`workspace-day.webp` in light mode, `workspace-night.webp` in dark mode) with animated rising coffee steam (`CoffeeSteam`).
  - **Center Column:** `ABOUT ME` / **A Little About Me** — introduces Manoj's B.Tech IT background at Saveetha Engineering College and how his Diploma in Electrical & Electronics Engineering bridges hardware and software.
  - **Right Column (`My Journey` — Education & Experience):** Interactive accordion timeline:
    1. **01 · 2019 – 2022 · 85%:** Diploma in Electrical & Electronics Engineering — *Guru Raghavendra Polytechnic College*
    2. **02 · 2023 – 2026 · CGPA: 7.91:** B.Tech Information Technology — *Saveetha Engineering College*
    3. **03 · June 2024 – July 2024 · 30 Days:** Artificial Intelligence Intern — *Retech Solutions Pvt. Ltd., Chennai* (*Health Monitoring System Using Wearables*)
  - **Bottom Row (4 Expertise Cards):**
    - *Software Development* — Building scalable web applications.
    - *Artificial Intelligence* — Exploring AI to solve real-world problems.
    - *Internet of Things (IoT)* — Working on smart and connected solutions.
    - *UI/UX Design* — Creating clean, intuitive interfaces.

---

### Screen 03 — Skills (`THE DEVELOPER CORE`)
- **Heading & Copy:** **Curiosity. Engineered.** — *The technologies behind my ideas.*
- **Visual Composition:** Two-column layout pairing minimalist editorial typography on the left with a real-time **Three.js / React Three Fiber** 3D sculpture on the right.
- **3D Sculpture & Live Interactions:**
  - **Central Core:** A translucent dark glass sphere (`MeshTransmissionMaterial`) housing a faceted inner nucleus and subtle antique-gold geodesic wireframe lattice.
  - **Three Orbital Rings:** Three thin metallic antique-gold (`#C9A66B`) rings rotating independently along tilted 3D axes.
  - **Floating Technology Medallions:** Official SVG technology logos rendered as high-DPI `CanvasTexture` medallions that continuously orient toward the camera so every logo stays readable.
  - **Interactive Controls:** Visitors can drag/orbit the 3D sculpture in 360°, move the cursor for subtle parallax tilt, hover any medallion to pause its orbit and enlarge it with a floating label, or click any medallion (or left-side technology link) to smoothly bring it toward the camera and display its engineering role and summary on the left.
  - **Performance & Accessibility:** Responsive bounding-sphere camera framing recalculates on window resize so orbital rings never clip; rendering suspends automatically (`frameloop="demand"`) when offscreen, respects `prefers-reduced-motion`, and includes an SVG/CSS fallback for non-WebGL devices.
- **All 7 Skill Categories & Technologies:**
  1. **Programming:** C, Java, Python, JavaScript
  2. **Frontend:** HTML5, CSS3, React.js, Flutter, Responsive Design
  3. **Backend:** Spring Boot, Hibernate, OOP, REST API fundamentals
  4. **Databases:** SQL, MySQL, Firebase, MongoDB
  5. **Development Tools:** VS Code, Git, GitHub, Docker, Google Antigravity
  6. **Design and AI:** Figma, Google Stitch, Prompt Engineering, AI-Assisted Development, UI/UX Design
  7. **Currently Learning:** Arduino, ESP32, Embedded Systems

---

### Screen 04 — Projects (`04 / SELECTED WORK` — *THE PROJECT FILES*)
- **Heading & Copy:** **Ideas into existence.** — *A collection of things I've designed, engineered and built.*
- **Visual Composition:** Two physical engineering dossier folders resting side by side in natural studio light — **File 01** in deep forest green (`#17392B`) and **File 02** in rich muted terracotta (`#934631`) — each featuring textured paper grain, folded cover edges, exposed engineering sheets peeking out, a brushed-silver paper clip, and an ivory identification plate.
- **Folder & Case-Study Interactions:**
  - Hovering applies subtle 3D perspective tilt, lifts the folder, and slides the internal documents upward.
  - Clicking physically opens the folder flap and expands into a full-screen editorial **Case Study Folio** with four browsable paper documents (keyboard `Arrow` & `Escape` accessible):
- **Project 01 — Scalable Smart E-Gate System** (*Artificial Intelligence & Internet of Things*):
  - *Overview:* An intelligent access control system combining computer vision and IoT to automate entry management.
  - *Documents:* **01 Project Overview** (Problem, Proposed Solution, Purpose, Contribution), **02 System Architecture** (SVG flow diagram: Optical Camera → Python CV Engine → ESP32 / Arduino → Motorized E-Gate), **03 Technologies** (Python, Computer Vision, ESP32, Arduino), and **04 Project Demonstration** (lazy-loaded on demand: an interactive hardware simulation with optical camera scanning, verification telemetry, status LEDs, and animated sliding gate doors).
- **Project 02 — yourRoommate** (*Full Stack Web Development*):
  - *Overview:* A web application designed to help users discover and connect with suitable roommates.
  - *Documents:* **01 Project Overview**, **02 Application Interface** (lazy-loaded synchronized laptop + smartphone prototype with lifestyle filter chips and sample profiles), **03 System Architecture** (SVG flow diagram: React Web App → Google Auth / Firebase Auth → Firebase DB Matching Query → WhatsApp Handoff), and **04 Technologies & Features** (React, Firebase, Google Authentication, Roommate matching, WhatsApp integration).

---

### Screen 05 — Contact (`05 / CONTACT`)
- **Heading & Copy:** **Let's make something *exceptional*.** — *I'm a software developer exploring the intersection of technology, design and human experience.*
- **Left Column — Interactive Hanging Double ID Card:**
  - Plain forest-green woven fabric lanyard connected via a brushed stainless-steel swivel clip to two overlapping physical PVC cards:
    - **Front Personal ID Card:** Upper warm ivory portrait area with Manoj's centered portrait and lower muted terracotta area displaying `MANOJ K`, `SOFTWARE DEVELOPER`, `Full Stack & AI Enthusiast`, `Member of M2V Technology`, and clickable **Instagram** and **LinkedIn** icons.
    - **Rear M2V Technology Card:** Deep forest-green matte PVC card tilted behind the front card displaying the official M2V Technology logo and `M2V TECHNOLOGY`, moving with independent secondary swing physics.
    - **Reverse Personal ID Card (Double-Click / Double-Tap or Press `Enter`):** Smoothly flips 180° in 3D to reveal `MANOJ K`, `B.Tech — Information Technology`, `Saveetha Engineering College`, `Graduated: 2026`, `CGPA: 7.91`, and a clickable email icon (`mailto:manojkesavan046@gmail.com`).
  - **Elastic Physics:** Visitors can grab, pull downward to stretch the woven SVG lanyard, drag sideways, and swing the cards; releasing triggers spring-damper physics that settles smoothly and stops the `requestAnimationFrame` loop at rest.
- **Right Column — M2V Branding & Private Correspondence Envelope:**
  - **M2V Technology Bar:** Minimal horizontal presentation with the official M2V logo, `M2V TECHNOLOGY`, and working links to the M2V website and Instagram.
  - **Interactive Correspondence Envelope:** Ivory paper envelope labeled `PRIVATE CORRESPONDENCE` sealed with a terracotta `MK` wax seal. Clicking the envelope separates the wax seal, opens the triangular flap, and slides out a `Dear Manoj,` letter form (`Full name`, `Email address`, `Enquiry type`: *Personal enquiry*, *Freelance project*, *Professional networking*, *Business collaboration*, `Message`, and **Seal & Send** button with validation, loading, and backend-confirmed delivery states).
  - **Footer:** `© 2026 MANOJ K` aligned bottom-left with an extending hairline separator.

---

## 4. Technical Stack & Architecture

- **Core Framework:** React `19.0.0`, TypeScript `5.7.3`, Vite `6.1.0`
- **3D Graphics (Skills Section):** Three.js `0.187.0`, `@react-three/fiber` `9.8.2`, `@react-three/drei` `10.7.9`
- **Animations & Physics:** GSAP `3.12.7` + custom `requestAnimationFrame` spring-damper physics (Hanging Lamp & Hanging ID Card) + CSS 3D perspective transforms & transitions
- **Icons & Typography:** `lucide-react` `0.475.0`, `@fontsource/cormorant-garamond`, `@fontsource/manrope`, `@fontsource/inter`
- **Accessibility & Performance:** `useReducedMotion` hook respecting `prefers-reduced-motion`, ARIA tablists/dialogs/live regions, lazy-loaded project demonstrations, offscreen 3D rendering suspension, and a custom MK SVG favicon.

---

## 5. Deployment & Official Links

### Hosting & Build Configuration
- **Source Control:** GitHub (`main` branch) — https://github.com/MANOJ23013575/manoj-portfolio
- **Hosting Platform:** Cloudflare Pages
- **Build Command:** `npm run build` (`tsc -b && vite build`)
- **Output Directory:** `dist`
- **Live URL:** https://manoj-portfolio-a1k.pages.dev/

### Verified Official Links
- **Live Portfolio:** https://manoj-portfolio-a1k.pages.dev/
- **GitHub:** https://github.com/MANOJ23013575
- **LinkedIn:** https://www.linkedin.com/in/manoj1014/
- **Email:** manojkesavan046@gmail.com
- **Personal Instagram:** https://www.instagram.com/_itsz._m.a.n.o.j_/
- **M2V Technology Website:** https://m2v-technology.m2vtechnology-co.workers.dev/
- **M2V Technology Instagram:** https://www.instagram.com/m2vtechnology.co/
