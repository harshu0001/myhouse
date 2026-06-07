"use client";

import { motion } from "framer-motion";
import { ExternalLink, BookOpen, LineChart, Sparkles } from "lucide-react";

interface ProjectsRoomProps {
  isLightOn?: boolean;
}

export default function ProjectsRoom({ isLightOn = false }: ProjectsRoomProps) {
  const projects = [
    {
      id: 1,
      title: "Adhyan (LMS)",
      category: "REAL-TIME COLLABORATION",
      desc: "LMS featuring WebRTC peer-to-peer live video broadcasting (sub-200ms latency) and a synchronized Socket.io + Redis digital whiteboard with state persistence.",
      tech: ["Next.js", "WebRTC", "Socket.io", "Node.js", "Express", "MongoDB", "Redis"],
      icon: BookOpen,
      link: "https://github.com/harshu0001/LMS_prodReady.git",
    },
    {
      id: 2,
      title: "FinDash",
      category: "DATA VISUALIZATION",
      desc: "High-throughput financial analytics dashboard leveraging Chart.js to map and visualize real-time market data ticks with a 0% lag rate.",
      tech: ["React", "Express", "Chart.js", "Tailwind CSS", "Node.js"],
      icon: LineChart,
      link: "https://github.com/harshu0001/finDash.git",
    },
    {
      id: 3,
      title: "Harvex Studio",
      category: "3D WEB GRAPHICS",
      desc: "Immersive 3D agency portfolio embedding custom WebGL shaders, math noise algorithms for 50,000+ interactive particles, and a smooth 60fps GSAP timeline.",
      tech: ["TypeScript", "Three.js", "React Three Fiber", "GSAP", "WebGL"],
      icon: Sparkles,
      link: "https://harvex.space/",
    },
  ];

  return (
    <div className={`w-full max-w-4xl mx-auto flex flex-col items-center justify-center px-6 transition-colors duration-500 ${
      isLightOn ? "text-zinc-900" : "text-white"
    }`}>
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <span className={`font-mono text-sm tracking-[0.3em] uppercase block mb-2 transition-colors duration-500 ${
          isLightOn ? "text-zinc-500" : "text-zinc-500"
        }`}>Blueprints & Sandbox Builds</span>
        <h3 className="text-3xl font-extrabold tracking-tight md:text-4xl font-sans">
          PROJECT ARCHIVE
        </h3>
      </motion.div>

      {/* Hanging frames corridor */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 relative items-start">
        {/* Horizontal gallery rod */}
        <div className={`absolute top-0 left-0 right-0 h-[3px] hidden md:block transition-colors duration-500 ${
          isLightOn ? "bg-zinc-800/40" : "bg-white/40"
        }`} />

        {projects.map((project, index) => {
          const IconComp = project.icon;
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="flex flex-col items-center relative"
            >
              {/* Hanging Wire (SVG) */}
              <svg
                className={`w-24 h-16 fill-none opacity-40 hidden md:block transition-colors duration-500 ${
                  isLightOn ? "stroke-zinc-800" : "stroke-white"
                }`}
                viewBox="0 0 100 60"
              >
                <line x1="50" y1="0" x2="15" y2="60" strokeWidth="1.5" />
                <line x1="50" y1="0" x2="85" y2="60" strokeWidth="1.5" />
                <circle cx="50" cy="3" r="2.5" fill={isLightOn ? "black" : "white"} stroke="none" />
              </svg>

              {/* Swing Animation Frame */}
              <motion.div
                whileHover={{ 
                  rotate: [0, -1.5, 1, -0.5, 0], 
                  scale: 1.02,
                  transition: { duration: 0.6, ease: "easeInOut" }
                }}
                style={{ transformOrigin: "top center" }}
                className={`w-full p-6 rounded-xl relative shadow-2xl backdrop-blur-md border-2 transition-all duration-500 flex flex-col justify-between min-h-[420px] ${
                  isLightOn
                    ? "bg-white border-zinc-800 text-zinc-900 shadow-[0_15px_30px_rgba(0,0,0,0.06)]"
                    : "bg-zinc-950/80 border-white text-white shadow-[0_15px_30px_rgba(255,255,255,0.02)]"
                }`}
              >
                {/* Corner brackets */}
                <div className={`absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 transition-colors duration-500 ${isLightOn ? "border-zinc-800/20" : "border-white/20"}`} />
                <div className={`absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 transition-colors duration-500 ${isLightOn ? "border-zinc-800/20" : "border-white/20"}`} />
                <div className={`absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 transition-colors duration-500 ${isLightOn ? "border-zinc-800/20" : "border-white/20"}`} />
                <div className={`absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 transition-colors duration-500 ${isLightOn ? "border-zinc-800/20" : "border-white/20"}`} />

                {/* Card content */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`p-1.5 border rounded-lg transition-colors duration-500 ${
                      isLightOn ? "border-zinc-200 text-zinc-600" : "border-zinc-800 text-zinc-400"
                    }`}>
                      <IconComp className="w-4 h-4" />
                    </div>
                    <span className={`text-[9px] font-mono uppercase tracking-widest transition-colors duration-500 ${
                      isLightOn ? "text-zinc-500" : "text-zinc-400"
                    }`}>{project.category}</span>
                  </div>

                  <h4 className="text-base font-bold tracking-tight mb-2">{project.title}</h4>
                  
                  <p className={`text-xs leading-relaxed mb-4 transition-colors duration-500 ${
                    isLightOn ? "text-zinc-700" : "text-zinc-300"
                  }`}>
                    {project.desc}
                  </p>
                </div>

                <div>
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1 mb-6">
                    {project.tech.map((t, i) => (
                      <span key={i} className={`text-[8px] font-mono border px-1.5 py-0.5 rounded transition-colors duration-500 ${
                        isLightOn
                          ? "bg-zinc-100 border-zinc-200 text-zinc-600"
                          : "bg-zinc-900/50 border-zinc-800/80 text-zinc-400"
                      }`}>
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Examine Blueprint link */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full flex items-center justify-center gap-2 border py-2 rounded-lg text-[10px] font-mono transition-colors duration-300 ${
                      isLightOn
                        ? "border-zinc-800 hover:bg-zinc-800 hover:text-white"
                        : "border-white hover:bg-white hover:text-black"
                    }`}
                  >
                    <span>Examine Blueprint</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
