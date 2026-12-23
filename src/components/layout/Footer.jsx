// File Name: Footer.jsx
import React from "react";
import { FaGithub, FaArrowUp, FaExternalLinkAlt, FaEnvelope } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiHuggingface } from "react-icons/si";
import { Link } from "react-router-dom";

const Footer = () => {
  const startYear = 2026;
  const currentYear = new Date().getFullYear();
  const yearDisplay = currentYear > startYear ? `${startYear} – ${currentYear}` : `${startYear}`;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="w-full text-white bg-[#030712]/95 backdrop-blur-2xl relative z-10 overflow-hidden">
      {/* Top cyber glowing divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

      {/* Atmospheric ambient glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[650px] h-[300px] rounded-full pointer-events-none -z-10"
        style={{ background: "radial-gradient(ellipse, rgba(6,182,212,0.1) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-cyan-500/15">
          {/* Column 1 & 2: Brand Identity & Philosophy (Spans 2 cols on lg) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/favicon.svg"
                alt="Himanvic logo"
                className="w-9 h-9 rounded-xl border border-cyan-500/40 p-0.5 bg-cyan-950/40 shadow-[0_0_15px_rgba(6,182,212,0.35)]"
              />
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-300 via-sky-300 to-amber-300 bg-clip-text text-transparent">
                Himanvic
              </span>
            </div>

            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm font-light">
              Studying C++ and Python fundamentals from the ground up — while pairing HTML/CSS/JS, WebAssembly, and AI-assisted workflows to ship privacy-first web apps.
            </p>

            <div className="flex items-center gap-2 mt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Always learning &amp; building</span>
              </div>
            </div>
          </div>

          {/* Column 3: Featured Creations */}
          <div className="flex flex-col gap-3">
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase text-cyan-400/90 font-mono">
              Live Projects
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-gray-400">
              <li>
                <a
                  href="https://vayunel.pages.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1.5"
                >
                  <span>Vayunel</span>
                  <span className="text-[10px] text-gray-500">AQI</span>
                </a>
              </li>
              <li>
                <a
                  href="https://naradnow.pages.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 transition-colors flex items-center gap-1.5"
                >
                  <span>NaradNow</span>
                  <span className="text-[10px] text-gray-500">News</span>
                </a>
              </li>
              <li>
                <a
                  href="https://rail-route-website.pages.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-300 transition-colors flex items-center gap-1.5"
                >
                  <span>Rail &amp; Route</span>
                  <span className="text-[10px] text-gray-500">Railways</span>
                </a>
              </li>
              <li>
                <a
                  href="https://pannavicweb.pages.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sky-300 transition-colors flex items-center gap-1.5"
                >
                  <span>Pannavic</span>
                  <span className="text-[10px] text-gray-500">Docs</span>
                </a>
              </li>
              <li className="pt-1">
                <Link
                  to="/projects"
                  className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors font-mono"
                >
                  View All Projects →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Navigation */}
          <div className="flex flex-col gap-3">
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase text-cyan-400/90 font-mono">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-gray-400">
              <li>
                <Link to="/#about" className="hover:text-white transition-colors">
                  About Himanvic
                </Link>
              </li>
              <li>
                <Link to="/#skills" className="hover:text-white transition-colors">
                  Technical Skills
                </Link>
              </li>
              <li>
                <Link to="/#projects" className="hover:text-white transition-colors">
                  Featured Projects
                </Link>
              </li>
              <li>
                <Link to="/#profile" className="hover:text-white transition-colors">
                  Profile &amp; Dynamics
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Connect & Socials */}
          <div className="flex flex-col gap-3">
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase text-cyan-400/90 font-mono">
              Connect
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-gray-400">
              <li>
                <a
                  href="https://github.com/himanvic"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <FaGithub className="text-sm" />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/Himanvic_dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <FaXTwitter className="text-sm" />
                  <span>X</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:himanvic.dev+1@gmail.com"
                  className="hover:text-cyan-300 transition-colors flex items-center gap-2"
                >
                  <FaEnvelope className="text-sm" />
                  <span>Email</span>
                </a>
              </li>
              <li>
                <a
                  href="https://huggingface.co/himanvic"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-300 transition-colors flex items-center gap-2"
                >
                  <SiHuggingface className="text-sm" />
                  <span>Hugging Face</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/himanvic/himanvic-portfolio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1.5 pt-1 font-mono"
                >
                  <span>Repository</span>
                  <FaExternalLinkAlt className="text-[10px]" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p className="text-center sm:text-left">
            © {yearDisplay} • Designed &amp; built by{" "}
            <span className="text-gray-200 font-medium">Himanvic</span>. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400 hover:bg-cyan-950/40 text-gray-300 hover:text-white transition-all cursor-pointer shadow-sm group"
          >
            <span>Back to top</span>
            <FaArrowUp className="text-[10px] group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
