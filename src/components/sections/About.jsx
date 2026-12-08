import React from "react";
import { HiOutlineTerminal, HiOutlineLightBulb } from "react-icons/hi";
import { FiCpu } from "react-icons/fi";

const About = () => {
  return (
    <section
      id="about"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 text-white z-10 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background ambient lighting (zero-blur CSS radial gradients) */}
      <div
        className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(245,158,11,0.1) 0%, transparent 70%)" }}
      />

      <div className="max-w-6xl w-full mx-auto relative z-10">
        {/* Section Header: Proper Centered Stack */}
        <div className="flex flex-col items-center justify-center text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-widest uppercase backdrop-blur-md shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>GET TO KNOW ME</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-300 text-transparent bg-clip-text pb-2 inline-block tracking-tight">
            About Me
          </h2>

          <p className="mt-3 text-sm sm:text-base text-gray-400 max-w-xl mx-auto">
            A look into who I am, how I approach software, and the foundations I'm building today.
          </p>
        </div>

        {/* Bento Grid: Left Main Narrative + Right Pillar Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* LEFT: Main Narrative Card (7 cols) */}
          <div className="lg:col-span-7 bg-[#090d1f]/85 border border-cyan-500/20 hover:border-cyan-500/40 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-2xl relative overflow-hidden flex flex-col justify-between transition-all duration-300 group">
            {/* Subtle glow orb */}
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-cyan-500/20 transition-all duration-500" />

            <div className="relative z-10 space-y-6">
              {/* Header inside card */}
              <div className="flex items-center gap-4 border-b border-white/10 pb-5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/30 via-blue-600/30 to-amber-500/20 border border-cyan-400/40 flex items-center justify-center font-black text-xl text-white shadow-[0_0_20px_rgba(6,182,212,0.35)] shrink-0">
                  H
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                    <span>Hey, I'm</span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-amber-300">
                      himanvic
                    </span>
                    <span className="text-xl">👋</span>
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-cyan-300/80 mt-0.5">
                    Student Developer • C++ / Python &amp; Web Builder
                  </p>
                </div>
              </div>

              {/* Story paragraphs */}
              <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed font-light">
                <p>
                  I&apos;m a student developer who enjoys turning ideas into practical, privacy-first software — from low-level systems experiments to offline-ready web tools people can open and use right away.
                </p>

                <p>
                  My active study focus is{" "}
                  <span className="text-white font-semibold bg-white/5 px-2 py-0.5 rounded border border-white/10">
                    C++ and Python
                  </span>
                  — digging into memory, data structures, and freestanding{" "}
                  <span className="text-cyan-300 font-medium">C++20 WebAssembly</span> kernels.
                </p>

                <p>
                  When shipping full browser products, I pair <span className="text-teal-300 font-medium">HTML, CSS, and JavaScript</span> with{" "}
                  <span className="text-purple-300 font-medium">AI-assisted development</span>—handling product architecture, privacy guardrails, debugging, and verification while building interfaces faster.
                </p>
              </div>
            </div>

            {/* Signature Quote Banner */}
            <div className="mt-8 pt-5 border-t border-cyan-500/20 relative z-10 flex items-center gap-3 bg-cyan-950/20 -mx-6 sm:-mx-10 -mb-6 sm:-mb-10 p-5 px-6 sm:px-10 rounded-b-3xl">
              <span className="text-2xl text-cyan-400 leading-none">“</span>
              <p className="italic text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-amber-300 font-medium text-sm sm:text-base">
                Curious by nature. Building by passion. Learning every day.
              </p>
            </div>
          </div>

          {/* RIGHT: Focus Pillars & Quick Attributes (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 sm:gap-5">
            {/* Pillar 1: Dedicated Arsenal */}
            <div className="bg-[#090d1f]/80 border border-sky-500/25 hover:border-sky-400/50 rounded-2xl p-5 sm:p-6 backdrop-blur-xl shadow-lg transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-400/30 text-sky-400 text-2xl group-hover:scale-110 transition-transform">
                  <FiCpu />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-sky-400 font-mono font-semibold">
                    Core Arsenal
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-white mt-0.5">
                    C++, Python &amp; WASM
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-300 mt-1 leading-snug">
                    Memory &amp; systems fundamentals in C++20 WebAssembly paired with Python logic.
                  </p>
                </div>
              </div>
            </div>

            {/* Pillar 2: Core Philosophy */}
            <div className="bg-[#090d1f]/80 border border-amber-500/25 hover:border-amber-400/50 rounded-2xl p-5 sm:p-6 backdrop-blur-xl shadow-lg transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-400 text-2xl group-hover:scale-110 transition-transform">
                  <HiOutlineLightBulb />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-amber-400 font-mono font-semibold">
                    How I Ship Web Apps
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-white mt-0.5">
                    HTML/CSS/JS + AI Co-Dev
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-300 mt-1 leading-snug">
                    Co-building responsive web UIs with AI while owning architecture, CSP security, and testing.
                  </p>
                </div>
              </div>
            </div>

            {/* Pillar 3: Active Mission */}
            <div className="bg-[#090d1f]/80 border border-cyan-500/25 hover:border-cyan-400/50 rounded-2xl p-5 sm:p-6 backdrop-blur-xl shadow-lg transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-2xl group-hover:scale-110 transition-transform">
                  <HiOutlineTerminal />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-cyan-400 font-mono font-semibold">
                    Current Focus
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-white mt-0.5">
                    Foundations &amp; Logic
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-300 mt-1 leading-snug">
                    Data structures, algorithmic efficiency, and clean, modular software design.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Status Pill at bottom */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-mono text-gray-400">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-gray-300">Status: Building &amp; Experimenting</span>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="text-amber-400">🐧</span>
            <span className="text-gray-300">Environment: Linux &amp; VS Code</span>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="text-cyan-400">⚡</span>
            <span className="text-gray-300">Study: C++ &amp; Python • Web: HTML/CSS/JS + AI</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
