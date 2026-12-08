// File Name: Profile.jsx
import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { slideInFromTop } from "../../utils/motion";
import { useDeviceCapabilities } from "@/utils/deviceCapabilities";
import { initCppEngine, getCppEngineSync } from "@/utils/cppEngine";

const WORDS = [
  {
    name: "Himanvic",
    subtitle: "Identity & Creator",
    description: "Student developer learning C++ & Python fundamentals while shipping live web apps with HTML/CSS/JS and AI.",
    colors: ["#38bdf8", "#00f0ff", "#06b6d4", "#facc15", "#ffffff"],
    primary: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.5)",
  },
  {
    name: "C++",
    subtitle: "Core Language & WASM",
    description: "Systems programming, algorithms, low-level mechanics, and freestanding C++20 WebAssembly kernels.",
    colors: ["#38bdf8", "#0284c7", "#00f0ff", "#7dd3fc", "#ffffff"],
    primary: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.55)",
  },
  {
    name: "Python",
    subtitle: "Core Language",
    description: "Rapid prototyping, algorithmic experiments, simulation logic, and developer tooling.",
    colors: ["#facc15", "#f59e0b", "#38bdf8", "#fbbf24", "#ffffff"],
    primary: "#facc15",
    glow: "rgba(250, 204, 21, 0.55)",
  },
  {
    name: "Dynamics",
    subtitle: "Computational Physics & WASM",
    description: "Where C++20 WebAssembly physics, system mechanics, and real-time browser graphics meet.",
    colors: ["#00f0ff", "#38bdf8", "#0ea5e9", "#facc15", "#ffffff"],
    primary: "#00f0ff",
    glow: "rgba(0, 240, 255, 0.5)",
  },
  {
    name: "Curiosity",
    subtitle: "Core Philosophy",
    description: "Driven by asking 'how does it work under the hood?' — mastering C++ & Python while pairing HTML/CSS/JS and AI to ship real tools.",
    colors: ["#f59e0b", "#38bdf8", "#10b981", "#fbbf24", "#ffffff"],
    primary: "#f59e0b",
    glow: "rgba(245, 158, 11, 0.5)",
  },
];

const sampleTargetPoint = (targets, index, total) => {
  if (!targets.length) return [0, 0];
  const mappedIndex = Math.min(
    targets.length - 1,
    Math.floor((index * targets.length) / Math.max(1, total))
  );
  return targets[mappedIndex];
};

const QuantumParticleCanvas = ({ activeIndex, onWordChange, particleCount, maxDpr, prefersReducedMotion }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const particlesRef = useRef([]);
  const ripplesRef = useRef([]);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const animFrameRef = useRef(null);
  const lastSwitchTimeRef = useRef(performance.now());
  const activeIndexRef = useRef(activeIndex);
  const wasmRef = useRef(getCppEngineSync());

  // Keep activeIndexRef synced
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  // Compute text target points using offscreen canvas sampling
  const getWordTargets = useCallback((text, width, height) => {
    const w = Math.round(width);
    const h = Math.round(height);
    if (w <= 0 || h <= 0) return [];
    const off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    const g = off.getContext("2d", { willReadFrequently: true });
    if (!g) return [];

    g.fillStyle = "#ffffff";
    g.textAlign = "center";
    g.textBaseline = "middle";

    const charCount = text.length;
    let fontSize = Math.min(130, Math.floor(w / (charCount * 0.58)));
    if (text === "C++") fontSize = Math.min(160, Math.floor(w * 0.36));
    if (text === "Python") fontSize = Math.min(135, Math.floor(w * 0.28));
    if (text === "Dynamics") fontSize = Math.min(120, Math.floor(w * 0.19));
    if (text === "Curiosity") fontSize = Math.min(110, Math.floor(w * 0.17));
    if (fontSize < 36) fontSize = 36;

    g.font = `900 ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    g.fillText(text, w / 2, h / 2);

    const imgData = g.getImageData(0, 0, w, h).data;
    const targets = [];
    const step = w < 600 ? 3 : 4;

    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        if (imgData[(y * w + x) * 4 + 3] > 120) {
          targets.push([x, y]);
        }
      }
    }

    // Fallback if no targets found
    if (targets.length === 0) {
      for (let i = 0; i < 500; i++) {
        const theta = (i / 500) * Math.PI * 2;
        const radius = Math.min(w, h) * 0.3;
        targets.push([w / 2 + Math.cos(theta) * radius, h / 2 + Math.sin(theta) * radius]);
      }
    }

    return targets;
  }, []);

  // Morph particles to target word with energetic supernova dispersal
  const applyWordMorph = useCallback((idx, burstIntensity = 1.0) => {
    const wordObj = WORDS[idx];
    if (!wordObj || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    if (width === 0 || height === 0) return;

    const targets = getWordTargets(wordObj.text || wordObj.name, width, height);
    if (!targets.length) return;

    const palette = wordObj.colors;
    const particles = particlesRef.current;
    const wasm = wasmRef.current;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const target = sampleTargetPoint(targets, i, particles.length);
      p.tx = target[0];
      p.ty = target[1];
      p.color = palette[Math.floor(Math.random() * palette.length)];

      const angle = Math.random() * Math.PI * 2;
      const force = (Math.random() * 16 + 6) * burstIntensity;
      const bvx = Math.cos(angle) * force;
      const bvy = Math.sin(angle) * force;
      p.vx += bvx;
      p.vy += bvy;

      if (wasm) {
        wasm.exports.set_particle_target(i, target[0], target[1], bvx, bvy);
      }
    }
  }, [getWordTargets]);

  // Singularity shockwave on click / tap
  const triggerShockwave = useCallback((cx, cy) => {
    const currentWord = WORDS[activeIndexRef.current] || WORDS[0];
    ripplesRef.current.push({
      x: cx,
      y: cy,
      radius: 12,
      maxRadius: 240,
      color: currentWord.primary,
      alpha: 0.95,
    });

    const particles = particlesRef.current;
    if (wasmRef.current) {
      wasmRef.current.exports.trigger_shockwave(particles.length, cx, cy);
    } else {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.hypot(dx, dy);

        if (dist < 260 && dist > 0) {
          const push = (1 - dist / 260) * 32;
          const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.3;
          p.vx += Math.cos(angle) * push;
          p.vy += Math.sin(angle) * push;
        }
      }
    }
    lastSwitchTimeRef.current = performance.now();
  }, []);

  // Initialize and run the simulation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    const updateSize = () => {
      if (!canvas.parentElement) return;
      const width = canvas.parentElement.offsetWidth;
      const height = Math.min(420, Math.max(300, Math.floor(window.innerHeight * 0.42)));

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Re-morph to current word with adjusted coordinates
      applyWordMorph(activeIndexRef.current, 0.3);
    };

    // Populate/trim particles cleanly to match device tier count
    if (particlesRef.current.length !== particleCount) {
      const initialTargets = getWordTargets(WORDS[0].name, 800, 380);
      const next = [];
      for (let i = 0; i < particleCount; i++) {
        const t = sampleTargetPoint(initialTargets, i, particleCount) || [400, 190];
        next.push(
          particlesRef.current[i] || {
            x: t[0] + (Math.random() - 0.5) * 100,
            y: t[1] + (Math.random() - 0.5) * 100,
            vx: (Math.random() - 0.5) * 4,
            vy: (Math.random() - 0.5) * 4,
            tx: t[0],
            ty: t[1],
            color: WORDS[0].colors[i % WORDS[0].colors.length],
            size: Math.random() * 1.5 + 1.2,
            seed: Math.random() * 1000,
          }
        );
      }
      particlesRef.current = next;
    }

    // Sync particles into C++20 WASM linear memory as soon as engine loads
    let cancelledWasm = false;
    const syncToWasm = (wasm) => {
      if (!wasm || cancelledWasm) return;
      wasmRef.current = wasm;
      const list = particlesRef.current;
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        wasm.exports.set_particle_pos(i, p.x, p.y, p.vx, p.vy, p.tx, p.ty, p.seed);
      }
    };
    if (wasmRef.current) syncToWasm(wasmRef.current);
    else initCppEngine().then(syncToWasm);

    updateSize();

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
    });
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          lastSwitchTimeRef.current = performance.now();
          if (!animFrameRef.current) {
            animFrameRef.current = requestAnimationFrame(render);
          }
        } else {
          if (animFrameRef.current) {
            cancelAnimationFrame(animFrameRef.current);
            animFrameRef.current = null;
          }
        }
      },
      { threshold: 0.05 }
    );

    if (containerRef.current) {
      intersectionObserver.observe(containerRef.current);
    }

    // Animation render loop
    const render = (time) => {
      const rect = canvas.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;

      // Auto-switch words every 3.8s
      if (time - lastSwitchTimeRef.current > 3800) {
        lastSwitchTimeRef.current = time;
        const nextIndex = (activeIndexRef.current + 1) % WORDS.length;
        onWordChange(nextIndex);
      }

      // Trail fade background matched cleanly to #050713 container
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(5, 7, 19, 0.28)";
      ctx.fillRect(0, 0, W, H);

      // Render expanding ripples from shockwave clicks
      const ripples = ripplesRef.current;
      for (let rIdx = ripples.length - 1; rIdx >= 0; rIdx--) {
        const rip = ripples[rIdx];
        rip.radius += 8;
        rip.alpha *= 0.92;

        if (rip.alpha < 0.02 || rip.radius > rip.maxRadius) {
          ripples.splice(rIdx, 1);
          continue;
        }

        ctx.save();
        ctx.strokeStyle = rip.color;
        ctx.globalAlpha = rip.alpha;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.stroke();
        // Hardware-accelerated halo ring without software Gaussian blur
        ctx.globalAlpha = rip.alpha * 0.35;
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.restore();
      }

      // Lighter blend mode for bright energetic quantum glow
      ctx.globalCompositeOperation = "lighter";
      const tSec = time * 0.001;
      const particles = particlesRef.current;
      const mouse = mouseRef.current;
      const wasm = wasmRef.current;

      if (wasm && particles.length > 0) {
        wasm.exports.step_particles(
          particles.length,
          tSec,
          mouse.x,
          mouse.y,
          mouse.active ? 1 : 0
        );
        const xy = wasm.particleXY;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const px = xy[i * 2];
          const py = xy[i * 2 + 1];
          p.x = px;
          p.y = py;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, py, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          // Quantum zero-point energy breathing
          const jitterX = Math.sin(tSec * 2.5 + p.seed) * 0.65;
          const jitterY = Math.cos(tSec * 2.2 + p.seed * 1.3) * 0.65;

          // Damped spring physics towards target position
          const dx = p.tx + jitterX - p.x;
          const dy = p.ty + jitterY - p.y;
          p.vx = (p.vx + dx * 0.055) * 0.84;
          p.vy = (p.vy + dy * 0.055) * 0.84;

          // Interactive cursor repulsion field
          if (mouse.active) {
            const mdx = p.x - mouse.x;
            const mdy = p.y - mouse.y;
            const dist = Math.hypot(mdx, mdy);
            if (dist < 110 && dist > 0) {
              const push = (1 - dist / 110) * 16;
              p.vx += (mdx / dist) * push;
              p.vy += (mdy / dist) * push;
            }
          }

          // Apply velocity
          p.x += p.vx;
          p.y += p.vy;

          // Draw particle
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!isVisible || prefersReducedMotion) return;
      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      cancelledWasm = true;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [applyWordMorph, getWordTargets, onWordChange, particleCount, maxDpr, prefersReducedMotion]);

  // When activeIndex changes from outside (e.g. pill click), trigger morph
  useEffect(() => {
    lastSwitchTimeRef.current = performance.now();
    applyWordMorph(activeIndex, 1.15);
  }, [activeIndex, applyWordMorph]);

  // Event handlers for mouse and touch
  const handleMouseMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current.active = false;
  };

  const handleTouchMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas || !e.touches.length) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: e.touches[0].clientX - rect.left,
      y: e.touches[0].clientY - rect.top,
      active: true,
    };
  };

  const handleTouchEnd = () => {
    mouseRef.current.active = false;
  };

  const handleClick = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    triggerShockwave(cx, cy);
  };

  const handleTouchStart = (e) => {
    const canvas = canvasRef.current;
    if (!canvas || !e.touches.length) return;
    const rect = canvas.getBoundingClientRect();
    const cx = e.touches[0].clientX - rect.left;
    const cy = e.touches[0].clientY - rect.top;
    triggerShockwave(cx, cy);
  };

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden select-none">
      <canvas
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={handleClick}
        onTouchStart={handleTouchStart}
        className="w-full block cursor-crosshair touch-none"
      />
    </div>
  );
};

const Profile = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { particleCount, maxDpr, prefersReducedMotion } = useDeviceCapabilities();

  const activeWord = WORDS[activeIndex] || WORDS[0];

  return (
    <section
      id="profile"
      className="flex flex-col items-center justify-center relative min-h-screen w-full py-20 px-4 sm:px-6 lg:px-8 z-10 overflow-hidden"
    >
      {/* Anchor for backward compatibility */}
      <div id="encryption" className="absolute -top-20" />

      {/* Ambient background glows (zero-blur radial gradients) */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-10 left-1/3 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(56,189,248,0.1) 0%, transparent 70%)" }}
      />

      {/* Top Header & Badge */}
      <div className="flex flex-col items-center text-center z-10 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-full bg-cyan-950/50 border border-cyan-500/40 text-cyan-300 text-xs sm:text-sm font-mono tracking-wide backdrop-blur-md shadow-lg shadow-cyan-950/40">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span>Aspiring Software Developer</span>
        </div>

        <motion.h2
          variants={slideInFromTop}
          initial="hidden"
          animate="visible"
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-100 pb-1"
        >
          My Profile{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-300">
            &amp;
          </span>{" "}
          Journey.
        </motion.h2>

        <p className="text-gray-300 text-sm sm:text-base md:text-lg mt-3 max-w-xl leading-relaxed">
          Building foundations today for a craft that will span decades.
        </p>
      </div>

      {/* Central Interactive Quantum Particle Morph Display */}
      <div className="relative w-full max-w-5xl mt-10 rounded-3xl bg-[#090b1c]/85 border border-cyan-500/30 p-4 sm:p-7 backdrop-blur-xl shadow-[0_0_60px_rgba(6,182,212,0.2)] flex flex-col items-center overflow-hidden z-10">
        {/* Subtle holographic border flare */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent pointer-events-none" />

        {/* Top telemetry bar */}
        <div className="flex flex-wrap items-center justify-between w-full mb-2 px-2 text-xs font-mono text-cyan-300/80 gap-2">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
            </span>
            <span className="text-gray-300 font-semibold">QUANTUM PARTICLE MORPH</span>
            <span className="hidden sm:inline text-cyan-400/60">•</span>
            <span className="hidden sm:inline text-gray-400">{particleCount} Active Entities</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <span className="hidden sm:inline">Hover to disperse</span>
            <span className="hidden sm:inline text-cyan-400/60">•</span>
            <span>Click for shockwave</span>
          </div>
        </div>

        {/* The Quantum Particle Morph Canvas */}
        <div className="w-full relative rounded-2xl overflow-hidden bg-[#050713] border border-cyan-500/25 shadow-inner">
          <QuantumParticleCanvas
            activeIndex={activeIndex}
            onWordChange={setActiveIndex}
            particleCount={particleCount}
            maxDpr={maxDpr}
            prefersReducedMotion={prefersReducedMotion}
          />

          {/* Active word info overlay badge (bottom-left) */}
          <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-xs font-mono flex items-center gap-2 pointer-events-none">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: activeWord.primary }}
            />
            <span className="text-white font-medium">{activeWord.name}</span>
            <span className="text-gray-400 hidden sm:inline">— {activeWord.subtitle}</span>
          </div>
        </div>

        {/* Interactive Word Selector Pills */}
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mt-6 w-full">
          {WORDS.map((w, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={w.name}
                onClick={() => setActiveIndex(idx)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? "text-white bg-gradient-to-r from-cyan-950/90 via-slate-900 to-cyan-950/90 border shadow-lg"
                    : "text-gray-400 hover:text-gray-200 bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-white/10"
                }`}
                style={{
                  borderColor: isActive ? w.primary : undefined,
                  boxShadow: isActive ? `0 0 20px ${w.glow}` : undefined,
                }}
              >
                <span
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: w.primary,
                    boxShadow: isActive ? `0 0 10px ${w.primary}` : "none",
                    transform: isActive ? "scale(1.25)" : "scale(1)",
                  }}
                />
                <span className="tracking-wide">{w.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Word Narrative Description */}
        <div className="mt-4 text-center min-h-[44px] flex items-center justify-center px-4">
          <motion.p
            key={activeWord.name}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-gray-300 text-xs sm:text-sm max-w-2xl leading-relaxed"
          >
            {activeWord.description}
          </motion.p>
        </div>

        {/* Simulation Attribution Badge */}
        <div className="mt-4 pt-4 border-t border-cyan-500/20 w-full flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-2 px-2">
          <div className="flex items-center gap-1.5">
            <span className="text-cyan-300 font-semibold">Interactive Canvas:</span>
            <span className="text-cyan-400 font-mono">C++20 WebAssembly Particle Engine</span>
            <span className="text-gray-500 hidden sm:inline">(Euler Dynamics)</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-gray-500 font-mono text-[11px] hidden md:inline">
              Damped Springs • Zero-Point Vibration • Shockwaves
            </span>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-algorithm-visualizer"))}
              className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 hover:border-cyan-300 text-cyan-200 hover:text-white font-mono text-[11px] transition-all cursor-pointer"
            >
              Open C++ WASM Lab →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
