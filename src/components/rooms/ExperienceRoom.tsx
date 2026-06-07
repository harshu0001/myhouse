"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

interface ExperienceRoomProps {
  isLightOn?: boolean;
}

export default function ExperienceRoom({ isLightOn = false }: ExperienceRoomProps) {
  const experiences = [
    {
      role: "Full Stack Developer",
      company: "Codingal",
      period: "Dec 2025 - Present",
      bullets: [
        "Engineered server-side whiteboard architecture using Socket.io, reducing sync latency by 40% and ensuring seamless multi-user synchronization.",
        "Developed a real-time chat module scaling to support 10k+ active student-instructor messages daily with zero packet drops.",
        "Architected robust backend integrations for Teacher Dashboard and automated calendars, reducing scheduling conflicts by 30%."
      ]
    },
    {
      role: "Front-End Developer",
      company: "Codepen.io",
      period: "May 2024 - Sept 2025",
      bullets: [
        "Redesigned high-fidelity UI using semantic HTML and CSS, boosting user engagement by 15%.",
        "Implemented modular, reusable CSS architecture and custom stylesheets, reducing CLS and speeding up render times by 20%."
      ]
    },
    {
      role: "B.Tech Student (CSE)",
      company: "IIIT Ranchi",
      period: "2022 - 2026",
      bullets: [
        "Specializing in Data Structures, Backend Web Architecture, and Database Systems with a cumulative CGPA of 8.13.",
        "Designed and implemented real-time peer-to-peer and 3D web personal projects.",
        "Participated in technical project development within the GDSC Hackathon environment."
      ]
    }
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
        }`}>History & Path</span>
        <h3 className="text-3xl font-extrabold tracking-tight md:text-4xl font-sans">
          EXPERIENCE CORRIDOR
        </h3>
      </motion.div>

      {/* Hanging frames corridor */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 relative items-start">
        {/* Horizontal gallery rod */}
        <div className={`absolute top-0 left-0 right-0 h-[3px] hidden md:block transition-colors duration-500 ${
          isLightOn ? "bg-zinc-800/40" : "bg-white/40"
        }`} />

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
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
              className={`w-full p-6 rounded-xl relative shadow-2xl backdrop-blur-md border-2 transition-all duration-500 cursor-help ${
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
              <div className="flex items-center gap-2 mb-3">
                <Briefcase className="w-4 h-4 text-zinc-500" />
                <span className={`text-[10px] font-mono uppercase tracking-widest transition-colors duration-500 ${
                  isLightOn ? "text-zinc-500" : "text-zinc-400"
                }`}>{exp.company}</span>
              </div>

              <h4 className="text-base font-bold tracking-tight mb-1">{exp.role}</h4>
              
              <div className={`flex items-center gap-1.5 font-mono text-[10px] mb-4 transition-colors duration-500 ${
                isLightOn ? "text-zinc-500" : "text-zinc-500"
              }`}>
                <Calendar className="w-3 h-3" />
                <span>{exp.period}</span>
              </div>

              <ul className={`space-y-2 text-xs transition-colors duration-500 ${
                isLightOn ? "text-zinc-700" : "text-zinc-300"
              }`}>
                {exp.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-zinc-500 mt-1 select-none font-bold">›</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
