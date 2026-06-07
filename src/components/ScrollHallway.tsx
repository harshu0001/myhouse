"use client";

import { useEffect, useState } from "react";
import { motion, MotionValue, useTransform, AnimatePresence, useMotionValueEvent } from "framer-motion";
import { Lightbulb, ArrowLeft } from "lucide-react";

import AboutRoom from "./rooms/AboutRoom";
import ProjectsRoom from "./rooms/ProjectsRoom";
import ExperienceRoom from "./rooms/ExperienceRoom";
import TechStackRoom from "./rooms/TechStackRoom";

interface ScrollHallwayProps {
  scrollYProgress: MotionValue<number>;
}

export default function ScrollHallway({ scrollYProgress }: ScrollHallwayProps) {
  const [isLightOn, setIsLightOn] = useState(false);
  const [isPulled, setIsPulled] = useState(false);
  const [activeRoom, setActiveRoom] = useState<"about" | "projects" | "experience" | "tech" | null>(null);
  const [nearDoor, setNearDoor] = useState<"about" | "projects" | "experience" | "tech" | null>(null);
  const [scale, setScale] = useState(1);

  // Auto scale 3D scene on mobile viewports
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setScale(Math.max(0.4, width / 768));
      } else {
        setScale(1);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fade in the hallway container after entering the front door (starts around 0.22)
  const containerOpacity = useTransform(scrollYProgress, [0.22, 0.28], [0, 1]);
  const hallwayPointerEvents = useTransform(scrollYProgress, (val) => val < 0.22 ? "none" as const : "auto" as const);

  // cameraZ depth: moves deeper into corridor (from 0px to 3600px) as we scroll down
  const cameraZ = useTransform(scrollYProgress, [0.28, 1.0], [0, 3800]);
  const smoothCameraZ = cameraZ;

  // Track proximity to doors to show HUD pointers
  useMotionValueEvent(smoothCameraZ, "change", (latest) => {
    if (latest >= 300 && latest <= 1100) {
      setNearDoor("about");
    } else if (latest >= 1100 && latest <= 1900) {
      setNearDoor("projects");
    } else if (latest >= 1900 && latest <= 2700) {
      setNearDoor("experience");
    } else if (latest >= 2700 && latest <= 3700) {
      setNearDoor("tech");
    } else {
      setNearDoor(null);
    }
  });

  // Keyboard entry handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeRoom !== null) return;
      if (nearDoor && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        setActiveRoom(nearDoor);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [nearDoor, activeRoom]);

  // Lock body scroll when a room overlay is open
  useEffect(() => {
    if (activeRoom !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [activeRoom]);

  // Dynamic rotation for doors (angle towards camera as they get closer)
  const aboutRotation = useTransform(smoothCameraZ, [0, 800, 1150], [80, 55, 45]);
  const projectsRotation = useTransform(smoothCameraZ, [0, 1600, 1950], [-80, -55, -45]);
  const experienceRotation = useTransform(smoothCameraZ, [0, 2400, 2750], [80, 55, 45]);
  const techRotation = useTransform(smoothCameraZ, [0, 3200, 3800], [-80, -55, -45]);

  // Doors Opacity map (fade in as they approach, fade out as they zoom past)
  // Total cameraZ depth goes up to 3800px.
  // Door 1 (About): placed at Z = -800px. Reaches screen at cameraZ = 800px.
  const aboutOpacity = useTransform(smoothCameraZ, [0, 600, 950, 1150], [0, 1, 1, 0]);
  const aboutInteract = useTransform(smoothCameraZ, (val) => (val >= 200 && val <= 1100) ? "auto" as const : "none" as const);

  // Door 2 (Projects): Z = -1600px. Reaches screen at cameraZ = 1600px.
  const projectsOpacity = useTransform(smoothCameraZ, [700, 1400, 1750, 1950], [0, 1, 1, 0]);
  const projectsInteract = useTransform(smoothCameraZ, (val) => (val >= 900 && val <= 1900) ? "auto" as const : "none" as const);

  // Door 3 (Experience): Z = -2400px. Reaches screen at cameraZ = 2400px.
  const experienceOpacity = useTransform(smoothCameraZ, [1500, 2200, 2550, 2750], [0, 1, 1, 0]);
  const experienceInteract = useTransform(smoothCameraZ, (val) => (val >= 1700 && val <= 2700) ? "auto" as const : "none" as const);

  // Door 4 (Tech Stack): Z = -3200px. Stays visible at the end of scroll.
  const techOpacity = useTransform(smoothCameraZ, [2300, 3000, 3800], [0, 1, 1]);
  const techInteract = useTransform(smoothCameraZ, (val) => (val >= 2500 && val <= 3800) ? "auto" as const : "none" as const);

  // 3D Hoops Z positions to draw the corridor length
  const hoopZPositions = [0, -400, -800, -1200, -1600, -2000, -2400, -2800, -3200, -3600];

  return (
    <motion.div
      style={{ opacity: containerOpacity, pointerEvents: hallwayPointerEvents }}
      className={`absolute inset-0 w-full h-full transition-colors duration-700 select-none ${
        isLightOn ? "bg-[#fbf9f4] text-zinc-900" : "bg-black text-white"
      }`}
    >
      {/* Ceiling Lamp Overlay (Fixed at top center) */}
      <div className="absolute top-0 inset-x-0 flex justify-center z-30 pointer-events-none">
        <svg className="w-[800px] h-[180px]" viewBox="0 0 800 180" preserveAspectRatio="xMidYMin meet">
          {/* Ceiling Mount */}
          <path
            d="M 370,0 L 430,0 L 420,12 L 380,12 Z"
            fill={isLightOn ? "#1c1917" : "#09090b"}
            stroke={isLightOn ? "#1c1917" : "#ffffff"}
            strokeWidth="2"
          />
          {/* Rod */}
          <line x1="400" y1="12" x2="400" y2="35" stroke={isLightOn ? "#1c1917" : "#ffffff"} strokeWidth="2" />
          {/* Shade */}
          <path
            d="M 375,35 L 425,35 L 440,65 L 360,65 Z"
            fill={isLightOn ? "#ffffff" : "#09090b"}
            stroke={isLightOn ? "#1c1917" : "#ffffff"}
            strokeWidth="2"
          />
          
          {/* Light Bulb */}
          <ellipse
            cx="400"
            cy="68"
            rx="10"
            ry="7"
            fill={isLightOn ? "#fef08a" : "#000000"}
            stroke={isLightOn ? "#eab308" : "#ffffff"}
            strokeWidth="1.5"
          />

          {/* Interactive Dotted Pull Cord */}
          <motion.g
            onClick={() => {
              setIsLightOn(!isLightOn);
              setIsPulled(true);
            }}
            animate={isPulled ? { y: [0, 16, 0] } : { y: 0 }}
            onAnimationComplete={() => setIsPulled(false)}
            className="cursor-pointer pointer-events-auto"
          >
            {/* Cord Line */}
            <line
              x1="412"
              y1="60"
              x2="412"
              y2="140"
              stroke={isLightOn ? "#4b5563" : "#d1d5db"}
              strokeWidth="1.5"
              strokeDasharray="2 3"
            />
            {/* Cord Handle Ring */}
            <circle
              cx="412"
              cy="145"
              r="6"
              fill="none"
              stroke={isLightOn ? "#1c1917" : "#ffffff"}
              strokeWidth="2"
            />
            <circle
              cx="412"
              cy="145"
              r="2.5"
              fill={isLightOn ? "#1c1917" : "#ffffff"}
              stroke="none"
            />
          </motion.g>
        </svg>
      </div>

      {/* Radial Yellow Light Projection Cone */}
      {isLightOn && (
        <div className="absolute inset-0 pointer-events-none z-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="hallwayLight" cx="50%" cy="10%" r="80%">
                <stop offset="0%" stopColor="#fef08a" stopOpacity="0.25" />
                <stop offset="40%" stopColor="#fef08a" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#hallwayLight)" />
          </svg>
        </div>
      )}

      {/* 3D Corridor Scene Viewport */}
      <div
        className="relative w-full h-full flex items-center justify-center overflow-hidden"
        style={{
          perspective: "1000px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Responsive Scale Wrapper for 3D layout */}
        <div
          style={{
            transform: `scale(${scale})`,
            transformStyle: "preserve-3d",
          }}
          className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none"
        >
          {/* Dynamic corridor container moving along Z based on scroll */}
          <motion.div
            style={{
              z: smoothCameraZ,
              transformStyle: "preserve-3d",
            }}
            className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none"
          >
          {/* 1. Wireframe Hoops passing Z-axis */}
          {hoopZPositions.map((hZ, idx) => (
            <div
              key={idx}
              className="absolute flex items-center justify-center pointer-events-none"
              style={{
                width: "600px",
                height: "450px",
                transform: `translateZ(${hZ}px)`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Box frame outline */}
              <div
                className={`w-full h-full border-2 rounded-2xl transition-colors duration-700 ${
                  isLightOn ? "border-zinc-300/40" : "border-zinc-800/40"
                }`}
              />
            </div>
          ))}

          {/* 2. Corridor Perspective Side Guide Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            {/* Draw floor & ceiling guide rails that go infinitely deep */}
            <g className={`transition-colors duration-700 ${isLightOn ? "stroke-zinc-300" : "stroke-zinc-800"}`} strokeWidth="1" strokeDasharray="5 5">
              <line x1="0" y1="0" x2="800" y2="600" className="hidden" /> {/* Just placeholder guides */}
            </g>
          </svg>

          {/* 3. 3D Doors */}
          
          {/* Door 1: About Me (Left Wall, Z = -800px) */}
          <motion.div
            style={{
              x: "-300px",
              y: "20px",
              z: -800,
              rotateY: aboutRotation,
              opacity: aboutOpacity,
              pointerEvents: aboutInteract,
              transformStyle: "preserve-3d",
            }}
            onClick={() => setActiveRoom("about")}
            className="absolute cursor-pointer w-[180px] h-[280px]"
          >
            <DoorCard label="ABOUT ME" isLightOn={isLightOn} side="left" />
          </motion.div>

          {/* Door 2: Projects (Right Wall, Z = -1600px) */}
          <motion.div
            style={{
              x: "300px",
              y: "20px",
              z: -1600,
              rotateY: projectsRotation,
              opacity: projectsOpacity,
              pointerEvents: projectsInteract,
              transformStyle: "preserve-3d",
            }}
            onClick={() => setActiveRoom("projects")}
            className="absolute cursor-pointer w-[180px] h-[280px]"
          >
            <DoorCard label="PROJECTS" isLightOn={isLightOn} side="right" isRestricted />
          </motion.div>

          {/* Door 3: Experience (Left Wall, Z = -2400px) */}
          <motion.div
            style={{
              x: "-300px",
              y: "20px",
              z: -2400,
              rotateY: experienceRotation,
              opacity: experienceOpacity,
              pointerEvents: experienceInteract,
              transformStyle: "preserve-3d",
            }}
            onClick={() => setActiveRoom("experience")}
            className="absolute cursor-pointer w-[180px] h-[280px]"
          >
            <DoorCard label="EXPERIENCE" isLightOn={isLightOn} side="left" />
          </motion.div>

          {/* Door 4: Tech Stack (Right Wall, Z = -3200px) */}
          <motion.div
            style={{
              x: "300px",
              y: "20px",
              z: -3200,
              rotateY: techRotation,
              opacity: techOpacity,
              pointerEvents: techInteract,
              transformStyle: "preserve-3d",
            }}
            onClick={() => setActiveRoom("tech")}
            className="absolute cursor-pointer w-[180px] h-[280px]"
          >
            <DoorCard label="TECH STACK" isLightOn={isLightOn} side="right" />
          </motion.div>
        </motion.div>
      </div>
    </div>

      {/* 4. Full Screen Active Room Modal Overlays */}
      <AnimatePresence>
        {activeRoom !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed inset-0 z-40 flex flex-col items-center justify-center p-6 backdrop-blur-lg overflow-y-auto ${
              isLightOn ? "bg-[#fbf9f4]/95 text-zinc-900" : "bg-black/95 text-white"
            }`}
          >
            {/* Top Toolbar */}
            <div className="absolute top-4 left-4 md:top-6 md:left-6 z-50">
              <motion.button
                whileHover={{ scale: 1.05, x: -3 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveRoom(null)}
                className={`flex items-center gap-1.5 md:gap-2 font-mono text-[10px] md:text-xs font-bold border-2 px-3 py-1.5 md:px-4 md:py-2 rounded-xl cursor-pointer ${
                  isLightOn
                    ? "bg-white border-zinc-800 text-zinc-800 hover:bg-zinc-100"
                    : "bg-black border-white text-white hover:bg-zinc-900"
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span>Return to Gallery</span>
              </motion.button>
            </div>

            {/* Room Inner Content Wrapper */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="w-full max-w-5xl flex items-center justify-center pt-24 pb-12 md:py-16"
            >
              {activeRoom === "about" && <AboutRoom isLightOn={isLightOn} />}
              {activeRoom === "projects" && <ProjectsRoom isLightOn={isLightOn} />}
              {activeRoom === "experience" && <ExperienceRoom isLightOn={isLightOn} />}
              {activeRoom === "tech" && <TechStackRoom isLightOn={isLightOn} />}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. Floating Bottom HUD Room Pointer Badge */}
      <AnimatePresence>
        {nearDoor && (
          <motion.div
            initial={{ opacity: 0, y: 30, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            className="fixed bottom-12 left-1/2 z-30 flex flex-col items-center gap-1.5 pointer-events-auto"
          >
            {/* Sketch Border Styling Container */}
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveRoom(nearDoor)}
              className={`px-6 py-3 border-[2px] rounded-2xl font-mono text-xs font-bold tracking-wider flex items-center gap-3 cursor-pointer transition-all duration-300 shadow-[0_12px_24px_rgba(0,0,0,0.15)] ${
                isLightOn
                  ? "bg-white border-zinc-800 text-zinc-800 hover:bg-zinc-50 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)]"
                  : "bg-zinc-950 border-white text-white hover:bg-zinc-900 hover:shadow-[0_4px_12px_rgba(255,255,255,0.15)]"
              }`}
            >
              {nearDoor === "about" && (
                <>
                  <motion.span animate={{ x: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}>←</motion.span>
                  <span>ENTER ABOUT ME</span>
                </>
              )}
              {nearDoor === "projects" && (
                <>
                  <span>ENTER PROJECTS</span>
                  <motion.span animate={{ x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}>→</motion.span>
                </>
              )}
              {nearDoor === "experience" && (
                <>
                  <motion.span animate={{ x: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}>←</motion.span>
                  <span>ENTER EXPERIENCE</span>
                </>
              )}
              {nearDoor === "tech" && (
                <>
                  <span>ENTER TECH STACK</span>
                  <motion.span animate={{ x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}>→</motion.span>
                </>
              )}
            </motion.button>
            <div className={`text-[9px] font-mono tracking-widest uppercase transition-colors duration-500 ${isLightOn ? "text-zinc-500" : "text-zinc-400"}`}>
              [ Click Button or Press Space ]
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* Door drawing helper component */
interface DoorCardProps {
  label: string;
  isLightOn: boolean;
  side: "left" | "right";
  isRestricted?: boolean;
}

function DoorCard({ label, isLightOn, side, isRestricted }: DoorCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      className={`w-full h-full border-[2.5px] rounded-xl relative p-4 flex flex-col justify-between transition-all duration-300 shadow-[0_15px_30px_rgba(0,0,0,0.3)] ${
        isLightOn
          ? "bg-white border-zinc-800 text-zinc-800 hover:shadow-[0_0_20px_rgba(0,0,0,0.08)]"
          : "bg-zinc-950 border-white text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.08)]"
      }`}
    >
      {/* Decorative Panels */}
      <div className={`absolute inset-2 border border-dashed rounded-lg opacity-30 ${isLightOn ? "border-zinc-800" : "border-white"}`} />
      <div className={`absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-[1px] opacity-20 ${isLightOn ? "bg-zinc-800" : "bg-white"}`} />

      {/* Door Knob */}
      <div
        className={`absolute w-3.5 h-3.5 border-2 rounded-full top-1/2 -translate-y-1/2 ${
          side === "left" ? "right-3" : "left-3"
        } ${isLightOn ? "border-zinc-800 bg-zinc-200" : "border-white bg-zinc-800"}`}
      />

      {/* Keyhole */}
      <div
        className={`absolute w-1 h-2 top-[calc(50%+8px)] ${
          side === "left" ? "right-4.5" : "left-4.5"
        } ${isLightOn ? "bg-zinc-800" : "bg-white"}`}
      />

      {/* Caution Tape stripes (for restricted Projects room) */}
      {isRestricted && (
        <div className="absolute inset-x-0 bottom-12 h-6 overflow-hidden border-y border-red-500 bg-red-950/20 flex items-center justify-center rotate-[-12deg] z-10">
          <span className="text-[7px] font-mono font-bold tracking-widest text-red-500">
            ENTER AT OWN RISK
          </span>
        </div>
      )}

      {/* Nameplate */}
      <div
        className={`border px-2 py-2 rounded bg-opacity-10 text-center font-mono text-[10px] tracking-widest font-bold z-10 uppercase ${
          isRestricted
            ? "border-red-500 text-red-500 bg-red-950/20 animate-pulse"
            : isLightOn
            ? "border-zinc-800 text-zinc-800 bg-zinc-100"
            : "border-white text-white bg-zinc-900"
        }`}
      >
        {label}
      </div>

      {/* Click Prompt */}
      <div className={`text-[8px] font-mono text-center tracking-widest uppercase z-10 opacity-50 ${isRestricted && "text-red-400"}`}>
        [ Click to Open ]
      </div>
    </motion.div>
  );
}
