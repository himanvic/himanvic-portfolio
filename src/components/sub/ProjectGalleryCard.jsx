// File Name: ProjectGalleryCard.jsx
import React, { useState, useRef } from "react";
import { SiCplusplus, SiPython } from "react-icons/si";
import { FaGithub, FaStar, FaExternalLinkAlt, FaInfoCircle } from "react-icons/fa";
import { useDeviceCapabilities } from "@/utils/deviceCapabilities";

const ProjectGalleryCard = ({ name, description, link, repo, tech, image, stars, onInspect }) => {
  const [imgError, setImgError] = useState(!image);
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const { isCoarsePointer, prefersReducedMotion } = useDeviceCapabilities();

  const isGithub = link && link.includes("github.com");
  const hasCpp = tech?.some((t) => t.toLowerCase().includes("c++") || t.toLowerCase() === "cpp");
  const hasPython = tech?.some((t) => t.toLowerCase().includes("python"));

  // Direct DOM tilt & specular sheen updates (disabled on touch screens / reduced-motion)
  const handleMouseMove = (e) => {
    if (isCoarsePointer || prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.025, 1.025, 1.025)`;
    if (glareRef.current) {
      const gx = ((x / rect.width) * 100).toFixed(1);
      const gy = ((y / rect.height) * 100).toFixed(1);
      glareRef.current.style.opacity = "0.18";
      glareRef.current.style.background = `radial-gradient(circle 240px at ${gx}% ${gy}%, rgba(0, 240, 255, 0.35), rgba(250, 204, 21, 0.15) 40%, transparent 80%)`;
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        transition: "transform 0.15s ease-out",
      }}
      className="bg-[#090d1f]/90 rounded-2xl shadow-xl overflow-hidden w-[300px] sm:w-[340px] border border-cyan-500/25 hover:border-cyan-400/50 flex flex-col justify-between backdrop-blur-xl group relative"
    >
      {/* Dynamic Specular Holographic Sheen */}
      <div
        ref={glareRef}
        className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300 rounded-2xl"
        style={{ opacity: 0 }}
      />

      <div>
        <div className="relative w-full h-48 overflow-hidden bg-[#060914] flex items-center justify-center">
          {!imgError ? (
            <img
              src={image}
              alt={name}
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="relative w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#0c1329] via-[#070b1a] to-[#02050f] border-b border-cyan-500/20 select-none">
              <div className="absolute w-32 h-32 rounded-full border border-cyan-500/15 pointer-events-none" />
              <div className="absolute w-20 h-20 rounded-full border border-amber-400/10 pointer-events-none" />

              <div className="relative z-10 mb-2 p-3 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 shadow-lg">
                {hasCpp ? (
                  <SiCplusplus className="text-4xl text-sky-400 drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]" />
                ) : hasPython ? (
                  <SiPython className="text-4xl text-amber-400 drop-shadow-[0_0_12px_rgba(250,204,21,0.6)]" />
                ) : (
                  <FaGithub className="text-4xl text-cyan-300 drop-shadow-[0_0_12px_rgba(6,182,212,0.6)]" />
                )}
              </div>

              <span className="relative z-10 text-xs font-mono font-semibold text-gray-200 tracking-wider">
                {name}
              </span>
            </div>
          )}

          {stars > 0 && (
            <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md border border-amber-400/30 text-amber-300 text-[10px] font-mono flex items-center gap-1 shadow-md">
              <FaStar className="text-[9px]" />
              <span>{stars}</span>
            </div>
          )}
        </div>

        <div className="p-5">
          <h3 className="text-lg font-bold mb-2 text-white group-hover:text-cyan-300 transition-colors">
            {name}
          </h3>
          <p className="text-sm text-gray-300 mb-4 leading-relaxed font-light line-clamp-3">
            {description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {tech?.map((item, i) => (
              <span
                key={i}
                className="text-[11px] bg-cyan-500/15 px-2.5 py-0.5 rounded-full text-cyan-300 border border-cyan-500/30 font-mono"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {link && (
        <div className="px-5 pb-5 flex items-center gap-2">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md ${
              isGithub
                ? "bg-slate-800/80 hover:bg-slate-700/90 text-gray-200 border border-cyan-500/30 hover:border-cyan-400"
                : "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-[1.02]"
            }`}
          >
            {isGithub ? (
              <>
                <FaGithub className="text-sm" />
                <span>View Code (GitHub)</span>
              </>
            ) : (
              <>
                <span>View Live App</span>
                <FaExternalLinkAlt className="text-[10px]" />
              </>
            )}
          </a>
          {repo && !isGithub && (
            <a
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} GitHub repository`}
              title="View Source on GitHub"
              className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 text-gray-200 border border-cyan-500/30 hover:border-cyan-400 transition-all cursor-pointer"
            >
              <FaGithub className="text-base" />
            </a>
          )}
          {onInspect && (
            <button
              type="button"
              onClick={onInspect}
              aria-label={`${name} build breakdown`}
              title="Architecture & AI Workflow Breakdown"
              className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400 transition-all cursor-pointer"
            >
              <FaInfoCircle className="text-base" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectGalleryCard;
