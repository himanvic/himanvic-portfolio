const deepFreeze = (obj) => {
  if (obj && typeof obj === "object" && !Object.isFrozen(obj)) {
    Object.freeze(obj);
    Object.values(obj).forEach(deepFreeze);
  }
  return obj;
};

export const PROJECT_GALLERY = deepFreeze({
  "Featured Web Applications": [
    {
      id: "app-1",
      name: "Vayunel",
      description: "A sleek, India-focused weather and air quality web app delivering real-time forecasts, CPCB-standardized AQI estimates, and actionable weather guides for any Indian city, town, or PIN code.",
      tech: ["Live Forecasts", "CPCB AQI", "Cloudflare Pages", "Open-Meteo"],
      link: "https://vayunel.pages.dev/",
      repo: "https://github.com/himanvic/vayunel",
      image: "/assets/images/projects/vayunel.webp",
      breakdown: {
        architecture: [
          "CPCB AQI breakpoint calculations and multi-pollutant live estimates",
          "India city, town, and PIN code lookup deployed on Cloudflare Pages",
          "Responsive 24-hour weather trend visualization",
        ],
        workflow:
          "Architected product requirements, AQI data logic, and responsive UI iteration using AI-assisted HTML/CSS/JS development.",
      },
    },
    {
      id: "app-2",
      name: "NaradNow",
      description: "An Indian news and current affairs dashboard featuring real-time headlines, official PIB updates, topic filters, search, bookmarks, and automatic light/dark themes.",
      tech: ["News Dashboard", "PIB Updates", "Cloudflare Workers", "Category Filters"],
      link: "https://naradnow.pages.dev/",
      repo: "https://github.com/himanvic/naradnow",
      image: "/assets/images/projects/naradnow.webp",
      breakdown: {
        architecture: [
          "Edge Worker feed aggregation surfacing official PIB & news headlines",
          "Client-side topic filters, search, and bookmark persistence",
          "Adaptive dark/light reading interface",
        ],
        workflow:
          "Directed information architecture, feed filtering, and verification while building the frontend cleanly with AI-assisted coding.",
      },
    },
    {
      id: "app-3",
      name: "Rail & Route",
      description: "A calm, privacy-first Indian Railways companion offering timestamped live train status, station-to-station journey planning, and full route timetables.",
      tech: ["Live Train Status", "Route Timetables", "Station Search", "Cloudflare Pages"],
      link: "https://rail-route-website.pages.dev",
      repo: "https://github.com/himanvic/rail-route-website",
      image: "/assets/images/projects/rail-route.webp",
      breakdown: {
        architecture: [
          "Server-side Cloudflare API proxy with zero client credential leakage",
          "Timestamped live train running status and station route lookup",
          "Zero PNR tracking and clean timetable presentation",
        ],
        workflow:
          "Owned privacy requirements, proxy architecture, and timetable UX while shipping the web layer through AI-assisted workflows.",
      },
    },
    {
      id: "app-4",
      name: "Pannavic",
      description: "An offline-first PDF, Office, and image studio powered by freestanding C++20 WebAssembly, QPDF AES-256 encryption, pixel redaction, and strict connect-src 'none' privacy.",
      tech: ["C++20 WASM", "QPDF AES-256", "PDF.js & OCR", "Zero Uploads"],
      link: "https://pannavicweb.pages.dev/",
      repo: "https://github.com/himanvic/Pannavicweb",
      image: "/assets/images/projects/pannavic-web.webp",
      breakdown: {
        architecture: [
          "Freestanding C++20 WASM kernel (pannavic_core.cpp) for image ops, diffing, CRC32 & MD5/RC4",
          "Strict connect-src 'none' CSP, COOP/COEP headers, and full Service Worker offline precache",
          "Gated by Playwright E2E tests, Axe accessibility, and zero-external-fetch audits",
        ],
        workflow:
          "Designed C++20 WASM kernel, security architecture, and test gates alongside AI-assisted studio UI engineering.",
      },
    },
  ],
  "Open Source & Systems Experiments": [
    {
      id: "exp-1",
      name: "bottelneck.sys",
      description: "Systems and performance experimentation repository exploring low-level concepts, memory layout, and architecture fundamentals in C++.",
      tech: ["C++", "System Architecture", "Performance", "Low-Level"],
      link: "https://github.com/himanvic/bottelneck.sys",
      image: "/assets/images/projects/bottelneck.webp",
      breakdown: {
        architecture: [
          "Direct C++ memory layout, cache locality, and hardware benchmark studies",
          "Hands-on systems experiments written to strengthen core C++ mastery",
        ],
        workflow:
          "Pure hands-on C++ systems practice focusing on how software interacts with hardware fundamentals.",
      },
    },
    {
      id: "exp-2",
      name: "sanskode",
      description: "Algorithmic explorations, scripting logic, and experimental development in Python.",
      tech: ["Python", "Algorithms", "Automation", "Logic"],
      link: "https://github.com/himanvic/sanskode",
      image: "/assets/images/projects/sanskode.webp",
      breakdown: {
        architecture: [
          "Python algorithms, modular automation scripts, and computational experiments",
          "Focus on problem decomposition, data structures, and clean readable code",
        ],
        workflow:
          "Core Python practice sharpening logic, scripting patterns, and algorithmic thinking.",
      },
    },
    {
      id: "exp-3",
      name: "cmantic-modern",
      description: "A modernized C/C++ VS Code extension focused on code generation, refactoring helpers, and smoother systems programming workflows.",
      tech: ["C/C++ Tooling", "VS Code Extension", "Code Generation"],
      link: "https://github.com/himanvic/cmantic-modern",
      image: "/assets/images/projects/cmantic-modern.webp",
      breakdown: {
        architecture: [
          "Editor tooling tailored for modern C/C++ source navigation and generation",
          "Streamlined refactoring commands inside Visual Studio Code",
        ],
        workflow:
          "Built and maintained as a dedicated C/C++ developer productivity extension on GitHub.",
      },
    },
    {
      id: "exp-4",
      name: "ExtDiet",
      description: "Local-first VS Code extension bloat & usage profiler: disk bloat, startup triggers, Markdown/JSON reports, and dependency-safe cleanup with zero telemetry and zero Webviews.",
      tech: ["VS Code Extension", "Zero Runtime Deps", "Offline First", "< 40 KB"],
      link: "https://marketplace.visualstudio.com/items?itemName=himanvic.ext-diet",
      repo: "https://github.com/himanvic/ext-diet",
      image: "/assets/images/projects/ext-diet.webp",
      breakdown: {
        architecture: [
          "100% native TreeView sidebar (~1–2 MB RAM, zero Webviews, zero runtime dependencies)",
          "Deterministic Health Grade (A+–F), startup blocker & disk bloat diagnostics",
          "Dependency/pack-safe cleanup wizard plus local Markdown & JSON reports",
        ],
        workflow:
          "Published on VS Code Marketplace & Open VSX with zero network requests and full offline execution.",
      },
    },
  ],
});
