import React, { useEffect } from "react";
import { FaTimes, FaExternalLinkAlt, FaGithub, FaMicrochip, FaLayerGroup } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";

/**
 * Shared modal displaying architecture highlights, engineering vs AI role,
 * and verified live/repository links for any portfolio project.
 */
const ProjectBreakdownModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const { name, tag, description, tech = [], link, repo, breakdown, accent = "#38bdf8" } = project;
  const isGithubMain = link && link.includes("github.com");
  const repoUrl = repo || (isGithubMain ? link : null);
  const liveUrl = !isGithubMain ? link : null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`${name} architecture breakdown`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl rounded-3xl bg-[#090d1f]/95 border border-cyan-500/35 shadow-[0_0_60px_rgba(6,182,212,0.25)] overflow-hidden text-white p-6 sm:p-8"
      >
        <div
          className="absolute top-0 inset-x-0 h-px pointer-events-none"
          style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
        />

        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            {tag && (
              <span
                className="inline-block text-[11px] font-mono px-2.5 py-0.5 rounded-full border border-white/10 text-cyan-200 mb-2"
                style={{ backgroundColor: `${accent}22` }}
              >
                {tag}
              </span>
            )}
            <h3 className="text-2xl font-bold tracking-tight text-white">{name}</h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project breakdown"
            className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/50 text-gray-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <FaTimes className="text-sm" />
          </button>
        </div>

        <p className="text-sm text-gray-300 leading-relaxed font-light mb-5">
          {description}
        </p>

        {breakdown?.architecture?.length > 0 && (
          <div className="mb-5 p-4 rounded-2xl bg-[#050816]/90 border border-cyan-500/20">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 mb-2.5">
              <FaMicrochip />
              <span>Architecture &amp; Engineering Highlights</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-gray-300">
              {breakdown.architecture.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1 text-[10px]">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {breakdown?.workflow && (
          <div className="mb-5 p-4 rounded-2xl bg-purple-950/20 border border-purple-400/25">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-purple-300 mb-1.5">
              <HiSparkles />
              <span>Build &amp; AI-Assisted Workflow</span>
            </div>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              {breakdown.workflow}
            </p>
          </div>
        )}

        {tech.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-2">
              <FaLayerGroup className="text-cyan-400" />
              <span>Stack &amp; Capabilities</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-[11px] text-cyan-200 font-mono"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[160px] py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-lg transition-all"
            >
              <span>Launch Live App</span>
              <FaExternalLinkAlt className="text-xs" />
            </a>
          )}
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[160px] py-2.5 px-4 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-gray-100 border border-cyan-500/30 hover:border-cyan-400 text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-all"
            >
              <FaGithub className="text-sm" />
              <span>View Source Code</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectBreakdownModal;
