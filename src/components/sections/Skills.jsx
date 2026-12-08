import React, { useEffect, useRef } from "react";
import {
  SiCplusplus,
  SiPython,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiGit,
  SiGithub,
  SiLinux,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import { HiSparkles } from "react-icons/hi2";
import { useDeviceCapabilities } from "@/utils/deviceCapabilities";

const Skills = () => {
  const videoRef = useRef(null);
  const { allowBackgroundVideo } = useDeviceCapabilities();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !allowBackgroundVideo) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [allowBackgroundVideo]);

  return (
    <section
      id="skills"
      className="relative w-full py-24 sm:py-32 md:py-40 overflow-hidden flex flex-col items-center justify-center z-10"
    >
      <div
        className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)" }}
      />

      <div className="relative z-20 text-center px-4 sm:px-6 max-w-5xl w-full flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-3 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-widest uppercase backdrop-blur-md shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span>CORE FOCUS</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-300 text-transparent bg-clip-text pb-2 inline-block tracking-tight">
          Languages &amp; Tools
        </h2>

        <p className="text-gray-300 text-sm sm:text-base mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Learning core fundamentals in <span className="text-cyan-400 font-semibold">C++</span> and <span className="text-amber-400 font-semibold">Python</span>, while pairing <span className="text-teal-300 font-semibold">HTML / CSS / JS</span>, WebAssembly, and <span className="text-purple-300 font-semibold">AI-assisted development</span> to design and ship live web products.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl w-full mx-auto mb-6">
          <div className="bg-[#090d1f]/85 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-xl hover:border-cyan-400/60 transition-all hover:scale-[1.02] flex items-center gap-5 text-left shadow-lg group">
            <div className="p-4 bg-cyan-500/10 border border-cyan-400/30 rounded-xl text-cyan-400 text-5xl group-hover:scale-110 transition-transform">
              <SiCplusplus />
            </div>
            <div>
              <h3 className="text-white text-xl font-bold flex items-center gap-2">
                <span>C++</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 whitespace-nowrap shrink-0">Core Study</span>
              </h3>
              <p className="text-gray-300 text-sm mt-1 leading-snug">
                Object-oriented programming, memory fundamentals, algorithms, and WebAssembly kernels.
              </p>
            </div>
          </div>

          <div className="bg-[#090d1f]/85 border border-amber-500/30 rounded-2xl p-6 backdrop-blur-xl hover:border-amber-400/60 transition-all hover:scale-[1.02] flex items-center gap-5 text-left shadow-lg group">
            <div className="p-4 bg-amber-500/10 border border-amber-400/30 rounded-xl text-amber-400 text-5xl group-hover:scale-110 transition-transform">
              <SiPython />
            </div>
            <div>
              <h3 className="text-white text-xl font-bold flex items-center gap-2">
                <span>Python</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 whitespace-nowrap shrink-0">Logic</span>
              </h3>
              <p className="text-gray-300 text-sm mt-1 leading-snug">
                Scripting, automation, algorithmic problem solving, and experimental projects.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl w-full mx-auto mb-12">
          <div className="bg-[#090d1f]/80 border border-teal-500/30 rounded-2xl p-5 backdrop-blur-xl hover:border-teal-400/60 transition-all hover:scale-[1.02] flex items-center gap-4 text-left shadow-lg group">
            <div className="p-3 bg-teal-500/10 border border-teal-400/30 rounded-xl flex items-center gap-1.5 text-2xl shrink-0 group-hover:scale-105 transition-transform">
              <SiHtml5 className="text-orange-400" />
              <SiCss3 className="text-sky-400" />
              <SiJavascript className="text-yellow-300" />
            </div>
            <div>
              <h3 className="text-white text-base sm:text-lg font-bold flex flex-wrap items-center gap-2">
                <span className="whitespace-nowrap">HTML, CSS &amp; JS</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30 whitespace-nowrap shrink-0">Web Layer</span>
              </h3>
              <p className="text-gray-300 text-xs sm:text-sm mt-1 leading-snug">
                Browser UI, responsive layouts, and WASM integrations powering shipped web tools.
              </p>
            </div>
          </div>

          <div className="bg-[#090d1f]/80 border border-purple-500/30 rounded-2xl p-5 backdrop-blur-xl hover:border-purple-400/60 transition-all hover:scale-[1.02] flex items-center gap-4 text-left shadow-lg group">
            <div className="p-3.5 bg-purple-500/10 border border-purple-400/30 rounded-xl text-purple-300 text-4xl shrink-0 group-hover:scale-110 transition-transform">
              <HiSparkles />
            </div>
            <div>
              <h3 className="text-white text-base sm:text-lg font-bold flex flex-wrap items-center gap-2">
                <span className="whitespace-nowrap">AI-Assisted Dev</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 whitespace-nowrap shrink-0">Workflow</span>
              </h3>
              <p className="text-gray-300 text-xs sm:text-sm mt-1 leading-snug">
                Transparent AI co-building for fast UI iteration, debugging, and shipping real apps.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-2xl mx-auto w-full">
          <p className="text-xs uppercase tracking-wider text-cyan-400/80 mb-4 font-mono font-semibold">
            Development Environment &amp; Workflow
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-[#090d1f]/80 border border-cyan-500/20 hover:border-cyan-400/50 rounded-xl text-gray-300 hover:text-white transition-all shadow-sm">
              <SiGit className="text-orange-500 text-xl" />
              <span className="text-sm font-medium font-mono">Git</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2.5 bg-[#090d1f]/80 border border-cyan-500/20 hover:border-cyan-400/50 rounded-xl text-gray-300 hover:text-white transition-all shadow-sm">
              <SiGithub className="text-cyan-200 text-xl" />
              <span className="text-sm font-medium font-mono">GitHub</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2.5 bg-[#090d1f]/80 border border-cyan-500/20 hover:border-cyan-400/50 rounded-xl text-gray-300 hover:text-white transition-all shadow-sm">
              <SiLinux className="text-amber-300 text-xl" />
              <span className="text-sm font-medium font-mono">Linux</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2.5 bg-[#090d1f]/80 border border-cyan-500/20 hover:border-cyan-400/50 rounded-xl text-gray-300 hover:text-white transition-all shadow-sm">
              <VscCode className="text-cyan-400 text-xl" />
              <span className="text-sm font-medium font-mono">VS Code</span>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-algorithm-visualizer"))}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-950/80 via-slate-900/90 to-sky-950/80 border border-cyan-400/40 hover:border-cyan-300 text-cyan-200 hover:text-white text-xs sm:text-sm font-mono font-medium shadow-[0_0_24px_rgba(6,182,212,0.2)] hover:shadow-[0_0_32px_rgba(6,182,212,0.4)] transition-all hover:scale-[1.02] cursor-pointer"
            >
              Launch Live C++20 WASM Lab →
            </button>
          </div>
        </div>
      </div>

      {/* Cybernetic Background Wormhole Video on Desktop; lightweight radial fallback on Mobile/Lite */}
      <div
        className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden"
        style={{
          maskImage: "radial-gradient(ellipse 75% 70% at 50% 50%, black 25%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 70% at 50% 50%, black 25%, transparent 85%)",
        }}
      >
        {allowBackgroundVideo ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            className="w-full h-full object-cover opacity-45"
            style={{
              filter: "hue-rotate(285deg) saturate(1.35) brightness(1.15)",
            }}
          >
            <source src="/assets/videos/skills.webm" type="video/webm" />
          </video>
        ) : (
          <div
            className="w-full h-full opacity-60"
            style={{
              background:
                "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(6,182,212,0.14) 0%, rgba(14,116,144,0.06) 45%, transparent 75%)",
            }}
          />
        )}
      </div>
    </section>
  );
};

export default Skills;
