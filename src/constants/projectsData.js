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
  },
]);
