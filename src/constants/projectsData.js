const deepFreeze = (obj) => {
  if (obj && typeof obj === "object" && !Object.isFrozen(obj)) {
    Object.freeze(obj);
    Object.values(obj).forEach(deepFreeze);
  }
  return obj;
};

export const PROJECTS = deepFreeze([
  {
    id: 1,
    name: "Vayunel",
    image: "/assets/images/projects/vayunel.webp",
    tag: "Live Weather & AQI",
    tech: ["Real-Time Forecasts", "CPCB AQI", "India PIN Search"],
    accent: "#38bdf8",
    description:
      "A sleek, India-focused weather and air quality web app delivering real-time forecasts, CPCB-standardized AQI estimates, and actionable daily weather guides for any Indian city, town, or PIN code.",
    link: "https://vayunel.pages.dev/",
    repo: "https://github.com/himanvic/vayunel",
    breakdown: {
      architecture: [
        "CPCB AQI breakpoint calculations and multi-pollutant live estimates",
        "India city, town, and PIN code lookup deployed on Cloudflare Pages",
        "Responsive single-page forecasting dashboard with 24-hour trend curves",
      ],
      workflow:
        "Defined product specs, AQI computation logic, and deployment testing while using AI-assisted workflows to craft the dark glass HTML/CSS/JS interface.",
    },
  },
  {
    id: 2,
    name: "Pannavic",
    image: "/assets/images/projects/pannavic-web.webp",
    tag: "Offline Document Studio",
    tech: ["C++20 WASM", "QPDF AES-256", "Zero Server Uploads"],
    accent: "#2e8bff",
    description:
      "An offline-first PDF, Office, and image studio running in browser memory with freestanding C++20 WebAssembly, QPDF AES-256 encryption, true pixel redaction, and strict connect-src 'none' privacy.",
    link: "https://pannavicweb.pages.dev/",
    repo: "https://github.com/himanvic/Pannavicweb",
    breakdown: {
      architecture: [
        "Freestanding C++20 WASM kernel (pannavic_core.cpp) for redaction, diffs, CRC32 & MD5/RC4",
        "Strict connect-src 'none', COOP/COEP isolation, and Service Worker offline cache",
        "Verified via automated Playwright E2E, CSP asset audits, and Axe accessibility gates",
      ],
      workflow:
        "Engineered C++20 WebAssembly compute routines, CSP privacy guarantees, and Playwright test specs alongside AI-assisted HTML/CSS/JS studio construction.",
    },
  },
  {
    id: 3,
    name: "cmantic-modern",
    image: "/assets/images/projects/cmantic-modern.webp",
    tag: "VS Code Extension",
    tech: ["C/C++ Tooling", "VS Code Extension", "Code Generation"],
    accent: "#a3e635",
    description:
      "A modernized C/C++ VS Code extension focused on code generation, refactoring helpers, and smoother systems programming workflows.",
    link: "https://github.com/himanvic/cmantic-modern",
    repo: "https://github.com/himanvic/cmantic-modern",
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
    id: 4,
    name: "ExtDiet",
    image: "/assets/images/projects/ext-diet.webp",
    tag: "VS Code Extension",
    tech: ["Zero Runtime Deps", "Offline Profiler", "< 40 KB VSIX"],
    accent: "#38bdf8",
    description:
      "Local-first VS Code extension bloat & usage profiler with disk footprint scanning, startup trigger auditing, Markdown/JSON reports, and dependency-safe cleanup. Zero telemetry and zero Webviews.",
    link: "https://marketplace.visualstudio.com/items?itemName=himanvic.ext-diet",
    repo: "https://github.com/himanvic/ext-diet",
    breakdown: {
      architecture: [
        "100% native TreeView sidebar (~1–2 MB RAM, zero Webviews, zero runtime dependencies)",
        "Deterministic A+–F Health Grade, disk bloat & startup trigger diagnostics",
        "Dependency/pack-safe cleanup wizard plus local Markdown & JSON audit reports",
      ],
      workflow:
        "Published on VS Code Marketplace & Open VSX with zero network requests and full offline execution.",
    },
  },
]);
