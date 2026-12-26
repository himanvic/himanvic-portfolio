<div align="center">

<img src="./public/favicon.svg" alt="Himanvic Logo" width="88" height="88" />

# 🌌 Himanvic — Developer Portfolio

**Studying low-level systems in C++ and problem-solving in Python — while shipping privacy-first web apps with WebAssembly, HTML/CSS/JS, and AI-assisted development.**

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-himanvic.pages.dev-00f0ff?style=for-the-badge&logo=cloudflarepages&logoColor=black)](https://himanvic.pages.dev)
[![C++20 WASM](https://img.shields.io/badge/C++20-WebAssembly_Core-00599C?style=for-the-badge&logo=cplusplus&logoColor=white)](./src/cpp/himanvic_core.cpp)
[![Python](https://img.shields.io/badge/Python-Logic_&_Algorithms-facc15?style=for-the-badge&logo=python&logoColor=black)](https://github.com/himanvic/sanskode)
[![License: MIT](https://img.shields.io/badge/License-MIT-38bdf8.svg?style=for-the-badge)](./LICENSE)

</div>

---

## 👨‍💻 About & Engineering Approach

I am a student developer focused on building strong fundamentals from the ground up:

- **Core Study (`C++` & `Python`):** Memory layout, data structures, algorithms, scripting, and freestanding **C++20 WebAssembly** kernels running directly in browser linear memory.
- **Web Shipping (`HTML / CSS / JS` + `AI-Assisted Dev`):** Pairing modern browser tooling and transparent AI-assisted workflows to rapidly build, debug, harden, and ship complete web applications while owning product specs, CSP security, and testing.

> *"Curious by nature. Building by passion. Learning every day."*

---

## 🚀 Live Featured Web Applications

| Application | Description | Live Demo | Repository |
| :--- | :--- | :--- | :--- |
| **Pannavic** | Offline-first PDF, Office & image studio powered by freestanding C++20 WASM, QPDF AES-256 encryption, pixel redaction, and `connect-src 'none'` privacy. | [pannavicweb.pages.dev](https://pannavicweb.pages.dev/) | [`Pannavicweb`](https://github.com/himanvic/Pannavicweb) |
| **Vayunel** | India-focused weather and air quality web app delivering real-time forecasts, CPCB-standardized AQI estimates, and PIN-code search. | [vayunel.pages.dev](https://vayunel.pages.dev/) | [`vayunel`](https://github.com/himanvic/vayunel) |
| **NaradNow** | Indian news and current affairs dashboard with official PIB updates, topic filters, bookmarks, and light/dark themes. | [naradnow.pages.dev](https://naradnow.pages.dev/) | [`naradnow`](https://github.com/himanvic/naradnow) |
| **Rail & Route** | Privacy-first Indian Railways companion offering live running status, route timetables, and server-side API proxy with zero PNR tracking. | [rail-route-website.pages.dev](https://rail-route-website.pages.dev) | [`rail-route-website`](https://github.com/himanvic/rail-route-website) |

---

## 🔬 Systems & Algorithmic Experiments

* **[`cmantic-modern`](https://github.com/himanvic/cmantic-modern)** — Modernized C/C++ VS Code extension for code generation, refactoring helpers, and developer productivity.
* **[`ExtDiet`](https://github.com/himanvic/ext-diet)** ([Marketplace](https://marketplace.visualstudio.com/items?itemName=himanvic.ext-diet)) — Local-first VS Code extension bloat & usage profiler (`< 40 KB`, zero runtime deps, zero Webviews, 100% offline).
* **[`bottelneck.sys`](https://github.com/himanvic/bottelneck.sys)** — C++ systems and performance experimentation exploring memory layout, cache behavior, and low-level fundamentals.
* **[`sanskode`](https://github.com/himanvic/sanskode)** — Python explorations, algorithmic problem solving, and automation scripts.

---

## ✨ Architecture & Interactive Features

* **Freestanding C++20 WebAssembly Core ([`himanvic_core.cpp`](./src/cpp/himanvic_core.cpp) & [`cppEngine.js`](./src/utils/cppEngine.js)):**
  * Compiled cleanly with Clang (`--target=wasm32 -O3 -std=c++20 -nostdlib`) into a **4,951-byte** standalone `.wasm` binary with zero libc/Emscripten bloat and typed `Float32Array`/`Int32Array` memory views (with transparent JS fallbacks).
  * Drives quantum particle physics, QuickSort/BubbleSort trace recording, 2D elliptical planet projection, UTC solar terminator vectors, and 3D spherical star coordinates.
* **Interactive Hero & 8-Planet Orbit ([`SolarSystem.jsx`](./src/components/sub/SolarSystem.jsx), [`HoloCore3D.jsx`](./src/components/sub/HoloCore3D.jsx), [`RealTimeEarthCore.jsx`](./src/components/sub/RealTimeEarthCore.jsx)):**
  * Central 3D holographic core toggling into a real-time 3D Earth globe lit by UTC solar position.
  * **8 orbiting planetary pills** (`C++`, `Python`, `HTML/CSS/JS`, `AI Workflow`, `Linux`, `Git`, `VS Code`, `GitHub`) calculated via C++20 WASM.
* **Quantum Particle Morph Engine ([`Profile.jsx`](./src/components/sections/Profile.jsx)):**
  * Device-adaptive HTML5 Canvas simulation (up to `900` entities) using damped Euler springs, uniform glyph target sampling, cursor repulsion, and click shockwaves across `Himanvic`, `C++`, `Python`, `Dynamics`, and `Curiosity`.
* **Command Search & Linux Shell (`Ctrl + K` / [`CommandPalette.jsx`](./src/components/sub/CommandPalette.jsx)) + C++ WASM Lab ([`AlgorithmVisualizer.jsx`](./src/components/sub/AlgorithmVisualizer.jsx)):**
  * Quick search, hyperspace starfield warp, interactive terminal commands (`whoami`, `c++`, `python`, `ls`, `algo`, `earth`), and a live C++20 WASM QuickSort/BubbleSort visualizer accessible directly from Skills, Profile, or `Ctrl + K`.
* **3D Carousel, 2×2 Project Archive & Breakdown Modal ([`Projects.jsx`](./src/components/sections/Projects.jsx), [`ProjectBreakdownModal.jsx`](./src/components/sub/ProjectBreakdownModal.jsx)):**
  * 3D perspective carousel on `/` and balanced 2×2 archive on `/projects`, each featuring Live App, GitHub Source, and an interactive **Architecture & Build Breakdown** modal detailing engineering highlights and AI-assisted UI workflow.

---

## 🔒 Security & Privacy

* **Strict Edge Security Headers ([`public/_headers`](./public/_headers)):** Enforces `default-src 'none'` CSP allowlist (`'self'` + `'wasm-unsafe-eval'` for local WASM), `frame-ancestors 'none'`, `form-action 'none'`, HSTS preload, `COOP: same-origin`, `CORP: same-origin`, and strict `Permissions-Policy`.
* **Build-Time Subresource Integrity ([`vite.config.js`](./vite.config.js)):** Injects `sha384` SRI hashes onto compiled assets with source maps disabled.
* **Private Vulnerability Disclosure:** No personal email is exposed in app source or security metadata; reports route through GitHub Private Security Advisories ([`SECURITY.md`](./SECURITY.md) & [`security.txt`](./public/.well-known/security.txt)).
* **Least-Privilege CI ([`sync-projects.yml`](./.github/workflows/sync-projects.yml)):** Runs ESLint and Vite build checks with `permissions: contents: read`.

---

## 📁 Repository Structure

```text
himanvic-portfolio/
├── .github/workflows/
│   └── sync-projects.yml              # CI lint & build verification (contents: read)
├── public/
│   ├── .well-known/security.txt       # RFC 9116 private advisory contact
│   ├── _headers                       # Cloudflare Pages CSP, HSTS, caching & isolation
│   ├── _redirects                     # Cloudflare Pages SPA fallback routing
│   ├── favicon.svg                    # Custom H-monogram logo
│   ├── google9d38a9f619b0aa10.html    # Google Search Console ownership verification
│   ├── llms.txt                       # AI assistant & crawler summary
│   ├── robots.txt                     # Crawler & scraper rules
│   ├── sitemap.xml                    # XML sitemap for search indexing
│   └── assets/
│       ├── images/projects/           # Featured & experiment card banners (.webp / .png)
│       ├── textures/earth/            # 3D Earth surface & cloud textures
│       ├── videos/                    # Ambient Hero & Skills background loops
│       └── wasm/himanvic_core.wasm    # Compiled 4,951-byte C++20 WebAssembly binary
├── src/
│   ├── components/
│   │   ├── layout/                    # Navbar.jsx, Footer.jsx
│   │   ├── sections/                  # Hero.jsx, About.jsx, Skills.jsx, Projects.jsx, Profile.jsx, ProjectGallery.jsx
│   │   ├── sub/                       # SolarSystem.jsx, HoloCore3D.jsx, RealTimeEarthCore.jsx,
│   │   │                              # CommandPalette.jsx, AlgorithmVisualizer.jsx, ProjectBreakdownModal.jsx,
│   │   │                              # ProjectGalleryCard.jsx, RotatingTitles.jsx
│   │   └── GlobalStarfield.jsx        # 3D WebGL starfield background
│   ├── constants/                     # projectsData.js, projectGalleryData.js
│   ├── cpp/himanvic_core.cpp          # Freestanding C++20 simulation & math source
│   ├── pages/Projects.jsx             # /projects archive route
│   └── utils/                         # cppEngine.js, githubSync.js, deviceCapabilities.js, audio.js, motion.js
├── index.html                         # SEO metadata, OpenGraph, Twitter & JSON-LD
├── package.json
├── SECURITY.md
├── LICENSE                            # MIT License
└── vite.config.js                     # Vite config & SHA-384 SRI injection plugin
```

---

## 🛠️ Built With

`React 19` • `Vite` • `Tailwind CSS` • `Framer Motion` • `Three.js` • `C++20 WebAssembly` • `Cloudflare Pages`

---

## 📄 License & Reuse

Source code in this repository is licensed under the **[MIT License](./LICENSE)** (`Copyright (c) 2026 Himanvic`). If you fork or adapt this portfolio template, please replace personal branding copy, profile links, custom logo (`public/favicon.svg`), and personal project screenshots with your own.

## 📬 Contact

- **Email:** [himanvic.dev+1@gmail.com](mailto:himanvic.dev+1@gmail.com)
- **X:** [@Himanvic_dev](https://x.com/Himanvic_dev)
- **GitHub:** [github.com/himanvic](https://github.com/himanvic)
