"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Layers, Cpu, Wrench, CircleDot } from "lucide-react";

interface TechItem {
  name: string;
  category: string;
  usage: string;
  desc: string;
  level: number;
}

interface TechStackRoomProps {
  isLightOn?: boolean;
}

export default function TechStackRoom({ isLightOn = false }: TechStackRoomProps) {
  const [selectedTech, setSelectedTech] = useState<TechItem>({
    name: "Next.js",
    category: "Frontend Framework",
    usage: "Core stack (Daily)",
    desc: "Used as the primary application wrapper for all production client systems. Heavy focus on server components (RSC), App Router routing, API endpoints, and static generation strategies.",
    level: 5,
  });

  const categories = [
    {
      title: "LANGUAGES & CORE",
      icon: Terminal,
      items: [
        {
          name: "TypeScript",
          category: "Languages & Core",
          usage: "Primary (Daily)",
          desc: "Full integration across frontend and backend. Leveraged for complex utility types, strict API schemas, and bulletproof production compile checks.",
          level: 5,
        },
        {
          name: "JavaScript (ES6+)",
          category: "Languages & Core",
          usage: "Primary (Daily)",
          desc: "The foundation of all web structures. Expert in async runtimes, event loops, DOM rendering, and optimized performance logic.",
          level: 5,
        },
        {
          name: "C / C++",
          category: "Languages & Core",
          usage: "Academics (DSA)",
          desc: "Used for implementing advanced data structures and algorithms (DSA) during coursework, understanding low-level memory management and hardware interaction.",
          level: 4,
        },
        {
          name: "Python",
          category: "Languages & Core",
          usage: "Secondary (Scripts)",
          desc: "Utilized for shell scripting, local automation tools, database seeding, and basic data processing runs.",
          level: 4,
        },
      ],
    },
    {
      title: "FRONTEND & 3D WEB",
      icon: Layers,
      items: [
        {
          name: "React",
          category: "Frontend & 3D Web",
          usage: "Primary (Daily)",
          desc: "Expert in react hooks lifecycle, custom hook design, concurrent rendering, dynamic layouts, and client state structures.",
          level: 5,
        },
        {
          name: "Next.js",
          category: "Frontend & 3D Web",
          usage: "Core stack (Daily)",
          desc: "Used as the primary application wrapper for all production client systems. Heavy focus on server components (RSC), App Router routing, API endpoints, and static generation strategies.",
          level: 5,
        },
        {
          name: "Three.js / R3F",
          category: "Frontend & 3D Web",
          usage: "Creative (Frequent)",
          desc: "Used to build immersive 3D experiences, embedding custom WebGL shaders, math noise algorithms for particle systems, and rendering scenes in React Three Fiber.",
          level: 4,
        },
        {
          name: "GSAP",
          category: "Frontend & 3D Web",
          usage: "Creative (Frequent)",
          desc: "Utilized for complex timeline animations, scroll-linked interactions, and smooth camera transitions to achieve premium and tactile interfaces.",
          level: 4,
        },
        {
          name: "Tailwind CSS",
          category: "Frontend & 3D Web",
          usage: "Style system (Daily)",
          desc: "Used to construct responsive and modern design architectures. Expert in custom themes, Tailwind configurations, fluid utility design, and clean variable bindings.",
          level: 5,
        },
      ],
    },
    {
      title: "BACKEND & DATA",
      icon: Cpu,
      items: [
        {
          name: "Node.js / Express",
          category: "Backend & Data",
          usage: "Server side (Daily)",
          desc: "Built scalable RESTful and real-time APIs. Experience with heavy file routing, middleware chains, token authentication, and role-based access control (RBAC).",
          level: 5,
        },
        {
          name: "Socket.io / WebSockets",
          category: "Backend & Data",
          usage: "Real-Time (Frequent)",
          desc: "Implemented real-time client-server communication channels, multi-user whiteboard synchronization, and chat applications handling high message volumes.",
          level: 5,
        },
        {
          name: "MongoDB",
          category: "Backend & Data",
          usage: "Databases (Daily)",
          desc: "Designed document-based database architectures, schema validation, index creation, and aggregation pipelines for data-heavy applications.",
          level: 5,
        },
        {
          name: "PostgreSQL / MySQL",
          category: "Backend & Data",
          usage: "Databases (Frequent)",
          desc: "Designed relational database architectures. Skilled in query optimizations, indexing structures, relation mapping, and custom SQL scripting.",
          level: 4,
        },
        {
          name: "Redis",
          category: "Backend & Data",
          usage: "Caching (Frequent)",
          desc: "Utilized Redis for real-time pub/sub, whiteboard state persistence during disconnects, and performance optimization.",
          level: 4,
        },
        {
          name: "RESTful API",
          category: "Backend & Data",
          usage: "Architecture (Daily)",
          desc: "Designed and integrated scalable, self-documenting REST APIs with secure endpoint routing, request validation, middleware filtration, and standardized response schemas.",
          level: 5,
        },
        {
          name: "AI Integration",
          category: "Backend & Data",
          usage: "Smart Services (Frequent)",
          desc: "Integrated Large Language Models (LLMs), prompt templates, and streaming endpoints into application runtimes to build smart agentic interfaces and search features.",
          level: 4,
        },
        {
          name: "CRUD Applications",
          category: "Backend & Data",
          usage: "Core Operations (Daily)",
          desc: "Designed database schemas and API controllers handling Create, Read, Update, and Delete operations with robust input validation and transaction management.",
          level: 5,
        },
      ],
    },
    {
      title: "INFRA & TOOLS",
      icon: Wrench,
      items: [
        {
          name: "Git / GitHub",
          category: "Infra & Tools",
          usage: "Version control (Daily)",
          desc: "Skilled in git workflows, rebasing, merge conflict resolution, CI/CD GitHub Actions trigger setups, and clean release version tag management.",
          level: 5,
        },
        {
          name: "WebRTC",
          category: "Infra & Tools",
          usage: "Streaming (Project)",
          desc: "Implemented peer-to-peer live video and audio broadcasting for virtual classrooms with low sub-200ms media latency.",
          level: 4,
        },
        {
          name: "Vercel",
          category: "Infra & Tools",
          usage: "Deployment (Daily)",
          desc: "Primary hosting platform for serverless Next.js and static builds. Expert in preview deployments, custom domains, and edge middleware.",
          level: 5,
        },
        {
          name: "Claude Code",
          category: "Infra & Tools",
          usage: "AI Assistant (Daily)",
          desc: "Leveraged Anthropic's agentic CLI tool to accelerate terminal operations, codebase editing, refactoring cycles, and automated diagnostic scripting.",
          level: 5,
        },
        {
          name: "Docker",
          category: "Infra & Tools",
          usage: "DevOps (Frequent)",
          desc: "Containerized development and production environments. Expert in multi-stage builds, Docker Compose, and environment isolation.",
          level: 4,
        },
        {
          name: "AWS",
          category: "Infra & Tools",
          usage: "Cloud (Frequent)",
          desc: "Deployed and managed cloud infrastructure using services like EC2, S3 bucket storage, and IAM roles.",
          level: 4,
        },
      ],
    },
  ];

  return (
    <div className={`w-full max-w-4xl mx-auto flex flex-col md:flex-row items-stretch gap-10 px-6 min-h-[420px] transition-colors duration-500 ${
      isLightOn ? "text-zinc-900" : "text-white"
    }`}>
      {/* Interactive Shelving Unit */}
      <div className={`w-full md:w-1/2 flex flex-col justify-between border-2 rounded-2xl p-6 relative shadow-2xl backdrop-blur-md transition-all duration-500 ${
        isLightOn
          ? "bg-white border-zinc-800 shadow-[0_15px_30px_rgba(0,0,0,0.06)]"
          : "bg-zinc-950/80 border-white shadow-[0_15px_30px_rgba(255,255,255,0.02)]"
      }`}>
        <div className={`absolute -inset-1 border border-dashed rounded-2xl pointer-events-none transition-colors duration-500 ${
          isLightOn ? "border-zinc-800/20" : "border-white/20"
        }`} />

        <div className="space-y-6">
          {categories.map((cat, idx) => {
            const CatIcon = cat.icon;
            return (
              <div key={idx} className={`relative pb-4 border-b border-dashed last:border-b-0 last:pb-0 transition-colors duration-500 ${
                isLightOn ? "border-zinc-200" : "border-zinc-800"
              }`}>
                <div className="flex items-center gap-2 mb-3 text-zinc-500 font-mono text-[10px] tracking-widest font-bold">
                  <CatIcon className="w-3.5 h-3.5" />
                  <span>{cat.title}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item, itemIdx) => {
                    const isSelected = selectedTech.name === item.name;
                    return (
                      <motion.button
                        key={itemIdx}
                        onClick={() => setSelectedTech(item)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`font-mono text-xs px-3 py-1.5 rounded-lg border-2 transition-colors duration-200 cursor-pointer ${
                          isSelected
                            ? isLightOn
                              ? "bg-zinc-900 text-white border-zinc-900 font-bold"
                              : "bg-white text-black border-white font-bold"
                            : isLightOn
                            ? "bg-transparent border-zinc-200 text-zinc-500 hover:text-zinc-800 hover:border-zinc-400"
                            : "bg-transparent border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500"
                        }`}
                      >
                        {item.name}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Shelf bottom support sketch line */}
        <div className={`h-[2px] w-full mt-4 transition-colors duration-500 ${
          isLightOn ? "bg-zinc-200" : "bg-zinc-700"
        }`} />
      </div>

      {/* Blueprint Details Panel */}
      <div className="w-full md:w-1/2 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTech.name}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className={`flex-1 border-2 rounded-2xl p-8 flex flex-col justify-between relative shadow-2xl transition-all duration-500 ${
              isLightOn
                ? "bg-white border-zinc-800 text-zinc-900 shadow-[0_15px_30px_rgba(0,0,0,0.06)]"
                : "bg-black border-white text-white shadow-[0_15px_30px_rgba(255,255,255,0.02)]"
            }`}
          >
            {/* Grid blueprint background */}
            <div className={`absolute inset-0 opacity-5 pointer-events-none rounded-2xl overflow-hidden transition-colors duration-500 ${
              isLightOn
                ? "bg-[linear-gradient(to_right,#000000_1px,transparent_1px),linear-gradient(to_bottom,#000000_1px,transparent_1px)]"
                : "bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)]"
            } bg-[size:16px_16px]`} />

            <div>
              <div className={`flex items-center justify-between mb-4 pb-2 border-b z-10 relative transition-colors duration-500 ${
                isLightOn ? "border-zinc-200" : "border-zinc-800"
              }`}>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
                    {selectedTech.category}
                  </span>
                  <h4 className={`text-2xl font-bold tracking-tight mt-1 transition-colors duration-500 ${
                    isLightOn ? "text-zinc-900" : "text-white"
                  }`}>
                    {selectedTech.name}
                  </h4>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-zinc-500 block">USAGE</span>
                  <span className={`text-[11px] font-mono font-bold uppercase mt-1 block transition-colors duration-500 ${
                    isLightOn ? "text-zinc-800" : "text-white"
                  }`}>
                    {selectedTech.usage}
                  </span>
                </div>
              </div>

              <p className={`text-sm leading-relaxed z-10 relative font-sans transition-colors duration-500 ${
                isLightOn ? "text-zinc-700" : "text-zinc-300"
              }`}>
                {selectedTech.desc}
              </p>
            </div>

            {/* Spec level */}
            <div className={`mt-8 pt-4 border-t z-10 relative transition-colors duration-500 ${
              isLightOn ? "border-zinc-200" : "border-zinc-900"
            }`}>
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-2">
                SYSTEM CALIBRATION (PROFICIENCY)
              </span>
              <div className="flex gap-1.5 items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <CircleDot
                    key={i}
                    className={`w-4 h-4 transition-colors duration-500 ${
                      i < selectedTech.level
                        ? isLightOn
                          ? "text-zinc-900 fill-zinc-900"
                          : "text-white fill-white"
                        : isLightOn
                        ? "text-zinc-200"
                        : "text-zinc-800"
                    }`}
                  />
                ))}
                <span className="text-[10px] font-mono text-zinc-400 ml-2">
                  {selectedTech.level}/5 UNITS
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
