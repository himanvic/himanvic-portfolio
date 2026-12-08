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
      name: "Mausam India",
      description: "A sleek, India-focused weather and air quality web app delivering real-time forecasts, CPCB-standardized AQI estimates, and actionable weather guides for any Indian city, town, or PIN code.",
      tech: ["Live Forecasts", "CPCB AQI", "Cloudflare Pages", "Open-Meteo"],
      link: "https://mausam-india.pages.dev",
      image: "/assets/images/projects/mausam-india.webp",
    },
    {
      id: "app-2",
      name: "NaradNow",
      description: "An Indian news and current affairs dashboard featuring real-time headlines, official PIB updates, topic filters, search, bookmarks, and automatic light/dark themes.",
      tech: ["News Dashboard", "PIB Updates", "Cloudflare Workers", "Category Filters"],
      link: "https://naradnow.pages.dev/",
      image: "/assets/images/projects/naradnow.webp",
    },
    {
      id: "app-3",
      name: "Rail & Route",
      description: "A calm, privacy-first Indian Railways companion offering timestamped live train status, station-to-station journey planning, and full route timetables.",
      tech: ["Live Train Status", "Route Timetables", "Station Search", "Cloudflare Pages"],
      link: "https://rail-route-website.pages.dev",
      image: "/assets/images/projects/rail-route.webp",
    },
    {
      id: "app-4",
      name: "Pannavic Web",
      description: "An offline-first PDF, Office, and image studio powered by freestanding C++20 WebAssembly, QPDF AES-256 encryption, pixel redaction, and strict connect-src 'none' privacy.",
      tech: ["C++20 WASM", "QPDF AES-256", "PDF.js & OCR", "Zero Uploads"],
      link: "https://pannavicweb.pages.dev/",
      image: "/assets/images/projects/pannavic-web.webp",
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
    },
    {
      id: "exp-2",
      name: "sanskode",
      description: "Algorithmic explorations, scripting logic, and experimental development in Python.",
      tech: ["Python", "Algorithms", "Automation", "Logic"],
      link: "https://github.com/himanvic/sanskode",
      image: "/assets/images/projects/sanskode.webp",
    },
  ],
});
