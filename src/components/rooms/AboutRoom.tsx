"use client";

import { motion } from "framer-motion";
import { User, MapPin, Code2, Mail, Phone, GraduationCap } from "lucide-react";

interface AboutRoomProps {
  isLightOn?: boolean;
}

export default function AboutRoom({ isLightOn = false }: AboutRoomProps) {
  return (
    <div className={`w-full max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12 px-6 transition-colors duration-500 ${
      isLightOn ? "text-zinc-900" : "text-white"
    }`}>
      {/* Intro Card */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`w-full md:w-1/2 p-8 rounded-2xl relative shadow-2xl backdrop-blur-md border-2 transition-all duration-500 ${
          isLightOn
            ? "bg-white/95 border-zinc-800 shadow-[0_15px_40px_rgba(0,0,0,0.06)]"
            : "bg-zinc-950/80 border-white shadow-[0_15px_40px_rgba(255,255,255,0.02)]"
        }`}
      >
        {/* Sketch border accent */}
        <div className={`absolute -inset-1.5 border border-dashed rounded-2xl pointer-events-none transition-colors duration-500 ${
          isLightOn ? "border-zinc-800/20" : "border-white/20"
        }`} />

        <div className="flex items-center gap-4 mb-6">
          <div className={`p-3 border-2 rounded-full transition-colors duration-500 ${
            isLightOn ? "border-zinc-800 bg-zinc-100 text-zinc-900" : "border-white bg-black text-white"
          }`}>
            <User className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-bold font-sans tracking-tight">Harsh Pratap Singh</h3>
            <p className={`font-mono text-xs ${isLightOn ? "text-zinc-500" : "text-zinc-400"}`}>
              Full Stack Web Developer
            </p>
          </div>
        </div>

        <p className={`leading-relaxed font-sans text-sm md:text-base mb-6 transition-colors duration-500 ${
          isLightOn ? "text-zinc-700" : "text-zinc-300"
        }`}>
          I am a Computer Science & Engineering student at the Indian Institute of Information Technology, Ranchi (2022 - 2026). As a Full Stack Developer, I specialize in engineering high-concurrency real-time systems, robust backend architectures, and immersive interactive user interfaces. I love bridging structural backend systems with high-fidelity frontend motion design.
        </p>

        <div className={`space-y-3 font-mono text-xs transition-colors duration-500 ${
          isLightOn ? "text-zinc-600" : "text-zinc-400"
        }`}>
          <div className="flex items-center gap-3">
            <GraduationCap className="w-4.5 h-4.5 text-zinc-500 flex-shrink-0" />
            <span>B.Tech in CSE @ IIIT Ranchi (CGPA: 8.13)</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-4.5 h-4.5 text-zinc-500 flex-shrink-0" />
            <span>India / Remote Worldwide</span>
          </div>
          <div className="flex items-center gap-3">
            <Code2 className="w-4.5 h-4.5 text-zinc-500 flex-shrink-0" />
            <span>TypeScript, React, Node.js, WebSockets, WebRTC</span>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-4.5 h-4.5 text-zinc-500 flex-shrink-0" />
            <a href="mailto:prataph229@gmail.com" className="hover:underline">prataph229@gmail.com</a>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-4.5 h-4.5 text-zinc-500 flex-shrink-0" />
            <span>+91-8630989515</span>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex gap-4 mt-6 pt-4 border-t border-dashed border-zinc-500/20">
          <a
            href="https://github.com/harshu0001"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 font-mono text-[10px] border px-3 py-1.5 rounded-lg transition-colors ${
              isLightOn 
                ? "border-zinc-300 hover:border-zinc-800 text-zinc-600 hover:text-zinc-900" 
                : "border-zinc-800 hover:border-white text-zinc-400 hover:text-white"
            }`}
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/harshu0001/"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 font-mono text-[10px] border px-3 py-1.5 rounded-lg transition-colors ${
              isLightOn 
                ? "border-zinc-300 hover:border-zinc-800 text-zinc-600 hover:text-zinc-900" 
                : "border-zinc-800 hover:border-white text-zinc-400 hover:text-white"
            }`}
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            <span>LinkedIn</span>
          </a>
        </div>
      </motion.div>

      {/* Desk Sketch Graphics */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="w-full md:w-1/2 flex justify-center"
      >
        <svg
          viewBox="0 0 400 300"
          className={`w-full max-w-[350px] fill-none transition-colors duration-500 ${
            isLightOn ? "stroke-zinc-900 text-zinc-900" : "stroke-white text-white"
          }`}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Desk line */}
          <line x1="20" y1="260" x2="380" y2="260" strokeWidth="2.5" />
          <line x1="50" y1="260" x2="50" y2="295" strokeWidth="2" />
          <line x1="350" y1="260" x2="350" y2="295" strokeWidth="2" />

          {/* Laptop */}
          <rect x="130" y="160" width="140" height="90" rx="4" fill={isLightOn ? "#ffffff" : "#000000"} className="stroke-2 transition-colors duration-500" />
          {/* Keyboard base */}
          <polygon points="120,250 280,250 290,260 110,260" fill={isLightOn ? "#ffffff" : "#000000"} className="stroke-2 transition-colors duration-500" />
          {/* Screen lines */}
          <path d="M145,180 H255 M145,195 H210 M145,210 H235 M145,225 H180" className="opacity-30" strokeWidth="1" />
          <circle cx="200" cy="167" r="1.5" className="opacity-60" fill={isLightOn ? "black" : "white"} />

          {/* Desk Lamp */}
          <path d="M70,260 C70,200 110,180 90,140" />
          {/* Bulb head */}
          <path d="M80,140 Q90,120 105,135 L80,150 Z" fill={isLightOn ? "#ffffff" : "#000000"} className="stroke-2 transition-colors duration-500" />
          {/* Light rays (dashed) */}
          <line x1="95" y1="145" x2="120" y2="175" strokeDasharray="3 3" className="opacity-30" />
          <line x1="105" y1="140" x2="135" y2="160" strokeDasharray="3 3" className="opacity-30" />
          <line x1="85" y1="150" x2="105" y2="190" strokeDasharray="3 3" className="opacity-30" />

          {/* Plant */}
          <rect x="300" y="215" width="40" height="45" rx="2" fill={isLightOn ? "#ffffff" : "#000000"} className="transition-colors duration-500" />
          {/* Plant leaves */}
          <path d="M320,215 C320,185 295,190 290,180 C295,200 315,205 320,215 Z" fill="currentColor" fillOpacity={isLightOn ? 0.08 : 1} />
          <path d="M320,215 C320,180 345,185 350,175 C345,195 325,205 320,215 Z" fill="currentColor" fillOpacity={isLightOn ? 0.08 : 1} />
          <path d="M320,215 C315,170 330,165 325,155 C330,175 325,195 320,215 Z" fill="currentColor" fillOpacity={isLightOn ? 0.08 : 1} />

          {/* Coffee Mug */}
          <rect x="95" y="235" width="20" height="25" rx="2" fill={isLightOn ? "#ffffff" : "#000000"} className="transition-colors duration-500" />
          <path d="M115,240 C122,240 122,250 115,250" />
          {/* Steam lines */}
          <path d="M100,228 Q103,222 100,216" className="opacity-40" />
          <path d="M107,229 Q110,223 107,217" className="opacity-40" />

          {/* Books */}
          <g transform="translate(15, 0)">
            <rect x="250" y="235" width="12" height="25" rx="1" fill={isLightOn ? "#ffffff" : "#000000"} className="transition-colors duration-500" transform="rotate(-10 250 235)" />
            <rect x="262" y="235" width="12" height="25" rx="1" fill={isLightOn ? "#ffffff" : "#000000"} className="transition-colors duration-500" transform="rotate(-5 262 235)" />
            <rect x="274" y="235" width="12" height="25" rx="1" fill={isLightOn ? "#ffffff" : "#000000"} className="transition-colors duration-500" />
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
