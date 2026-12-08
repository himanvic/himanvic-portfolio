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
    name: "Mausam India",
    image: "/assets/images/projects/mausam-india.webp",
    tag: "Live Weather & AQI",
    tech: ["Real-Time Forecasts", "CPCB AQI", "India PIN Search"],
    accent: "#38bdf8",
    description:
      "A sleek, India-focused weather and air quality web app delivering real-time forecasts, CPCB-standardized AQI estimates, and actionable daily weather guides for any Indian city, town, or PIN code.",
    link: "https://mausam-india.pages.dev",
    repo: "https://github.com/himanvic/mausam-india",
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
    name: "NaradNow",
    image: "/assets/images/projects/naradnow.webp",
    tag: "News & Current Affairs",
    tech: ["Official PIB Updates", "Topic Filters", "Light/Dark Themes"],
    accent: "#10b981",
    description:
      "An Indian news and current affairs dashboard featuring real-time headlines, official PIB updates, topic filters, search, bookmarks, and automatic light/dark themes.",
    link: "https://naradnow.pages.dev/",
    repo: "https://github.com/himanvic/naradnow",
    breakdown: {
      architecture: [
        "Edge Worker aggregation surfacing verified official PIB & national updates",
        "Instant client-side topic filtering, search, and local bookmark storage",
        "Clean editorial typography with adaptive system light/dark themes",
      ],
      workflow:
        "Architected feed aggregation, privacy boundaries, and feature scope; built the responsive HTML/CSS/JS frontend with AI-assisted iteration.",
    },
  },
  {
    id: 3,
    name: "Rail & Route",
    image: "/assets/images/projects/rail-route.webp",
    tag: "Indian Railways Companion",
    tech: ["Live Train Status", "Route Timetables", "Zero PNR Tracking"],
    accent: "#f59e0b",
    description:
      "A calm, privacy-first Indian Railways companion offering timestamped live train status, station-to-station journey planning, and full route timetables with server-side API security and zero PNR tracking.",
    link: "https://rail-route-website.pages.dev",
    repo: "https://github.com/himanvic/rail-route-website",
    breakdown: {
      architecture: [
        "Timestamped live train running status and station-to-station route planner",
        "Server-side Cloudflare API proxy keeping credentials off client bundles",
        "Strict zero-PNR-tracking privacy model with low-clutter timetable UI",
      ],
      workflow:
        "Designed privacy constraints, API proxy behavior, and user journeys, pairing HTML/CSS/JS with AI-assisted coding and verification.",
    },
  },
  {
    id: 4,
    name: "Pannavic Web",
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
]);
