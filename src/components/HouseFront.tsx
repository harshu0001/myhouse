"use client";

import { useState } from "react";
import { motion, MotionValue, useTransform, AnimatePresence } from "framer-motion";

interface HouseFrontProps {
  scrollYProgress: MotionValue<number>;
}

export default function HouseFront({ scrollYProgress }: HouseFrontProps) {
  const [isMailboxHovered, setIsMailboxHovered] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const svgPointerEvents = useTransform(scrollYProgress, (val) => val > 0.22 ? "none" as const : "auto" as const);

  // 1. Scale of the entire house (zooms in from 1 to 20 to pass through door)
  const scale = useTransform(scrollYProgress, [0, 0.28], [1, 20]);
  
  // 2. Opacity of the house (fades out as we fully enter the door)
  const opacity = useTransform(scrollYProgress, [0.22, 0.28], [1, 0]);

  // 3. Gate opening angles (rotate outward in 3D)
  const leftGateRotateY = useTransform(scrollYProgress, [0.02, 0.18], [0, -110]);
  const rightGateRotateY = useTransform(scrollYProgress, [0.02, 0.18], [0, 110]);

  // 4. Welcome text zoom and opacity
  const textOpacity = useTransform(scrollYProgress, [0.16, 0.24, 0.32, 0.38], [0, 1, 1, 0]);
  const textScale = useTransform(scrollYProgress, [0.16, 0.28, 0.38], [0.6, 1.2, 3]);
  const textBlur = useTransform(scrollYProgress, [0.16, 0.32, 0.38], ["blur(4px)", "blur(0px)", "blur(12px)"]);

  return (
    <div className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden pointer-events-none">
      {/* 3D Perspective Wrapper for the House */}
      <motion.div
        style={{
          scale,
          opacity,
          transformOrigin: "50% 70%", // Zooms directly into the doorway center
        }}
        className="relative w-full max-w-[800px] aspect-[4/3] flex items-center justify-center"
      >
        {/* Main Line-Art House SVG */}
        <motion.svg
          style={{ pointerEvents: svgPointerEvents }}
          viewBox="0 0 800 600"
          className="w-full h-full text-white fill-none stroke-white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <defs>
            <pattern id="bricks" width="40" height="20" patternUnits="userSpaceOnUse">
              <rect width="40" height="20" fill="none" stroke="white" strokeWidth="0.8" className="opacity-15" />
              <line x1="20" y1="0" x2="20" y2="10" stroke="white" strokeWidth="0.8" className="opacity-15" />
              <line x1="0" y1="10" x2="40" y2="10" stroke="white" strokeWidth="0.8" className="opacity-15" />
              <line x1="0" y1="10" x2="0" y2="20" stroke="white" strokeWidth="0.8" className="opacity-15" />
              <line x1="40" y1="10" x2="40" y2="20" stroke="white" strokeWidth="0.8" className="opacity-15" />
            </pattern>
            {/* Warm window glow gradient */}
            <linearGradient id="windowGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fffbeb" />
              <stop offset="100%" stopColor="#fef08a" />
            </linearGradient>
            {/* Warm projecting light beam gradient */}
            <linearGradient id="lightBeam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
            </linearGradient>
            {/* Warm nameplate glow filter */}
            <filter id="plateGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1.8" result="blur" />
              <feComponentTransfer in="blur" result="boost">
                <feFuncA type="linear" slope="2" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="boost" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Starry Sky Background */}
          <g>
            {/* Background Tiny Stars */}
            <circle cx="50" cy="120" r="1" fill="white" className="opacity-40" stroke="none" />
            <circle cx="70" cy="50" r="1" fill="white" className="opacity-30" stroke="none" />
            <circle cx="120" cy="180" r="1.5" fill="white" className="opacity-50" stroke="none" />
            <circle cx="60" cy="220" r="1" fill="white" className="opacity-40" stroke="none" />
            <circle cx="700" cy="180" r="1.5" fill="white" className="opacity-50" stroke="none" />
            <circle cx="760" cy="70" r="1" fill="white" className="opacity-40" stroke="none" />
            <circle cx="740" cy="220" r="1" fill="white" className="opacity-30" stroke="none" />
            <circle cx="250" cy="40" r="1.5" fill="white" className="opacity-50" stroke="none" />
            <circle cx="380" cy="50" r="1" fill="white" className="opacity-40" stroke="none" />
            <circle cx="480" cy="40" r="1" fill="white" className="opacity-30" stroke="none" />
            <circle cx="580" cy="50" r="1.5" fill="white" className="opacity-50" stroke="none" />
            <circle cx="620" cy="30" r="1" fill="white" className="opacity-40" stroke="none" />
            
            {/* New Tiny Stars */}
            <circle cx="90" cy="160" r="1.2" fill="white" className="opacity-45" stroke="none" />
            <circle cx="150" cy="40" r="1" fill="white" className="opacity-35" stroke="none" />
            <circle cx="210" cy="110" r="0.8" fill="white" className="opacity-25" stroke="none" />
            <circle cx="690" cy="50" r="1" fill="white" className="opacity-30" stroke="none" />
            <circle cx="720" cy="130" r="1.3" fill="white" className="opacity-50" stroke="none" />
            <circle cx="600" cy="200" r="0.9" fill="white" className="opacity-40" stroke="none" />
            <circle cx="330" cy="150" r="1.1" fill="white" className="opacity-35" stroke="none" />
            <circle cx="500" cy="100" r="0.7" fill="white" className="opacity-25" stroke="none" />

            {/* Twinkling 4-Point Stars */}
            <motion.path
              d="M 80,76 Q 80,80 76,80 Q 80,80 80,84 Q 80,80 84,80 Q 80,80 80,76 Z"
              fill="white"
              stroke="none"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path
              d="M 720,95 Q 720,100 715,100 Q 720,100 720,105 Q 720,100 725,100 Q 720,100 720,95 Z"
              fill="white"
              stroke="none"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
              transition={{ duration: 4, delay: 1, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path
              d="M 150,46 Q 150,50 146,50 Q 150,50 150,54 Q 150,50 154,50 Q 150,50 150,46 Z"
              fill="white"
              stroke="none"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
              transition={{ duration: 3.5, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path
              d="M 660,55 Q 660,60 655,60 Q 660,60 660,65 Q 660,60 665,60 Q 660,60 660,55 Z"
              fill="white"
              stroke="none"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
              transition={{ duration: 4.5, delay: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path
              d="M 220,150 Q 220,153 217,153 Q 220,153 220,156 Q 220,153 223,153 Q 220,153 220,150 Z"
              fill="white"
              stroke="none"
              animate={{ opacity: [0.25, 1, 0.25], scale: [0.75, 1.05, 0.75] }}
              transition={{ duration: 3.2, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path
              d="M 520,60 Q 520,63 517,63 Q 520,63 520,66 Q 520,63 523,63 Q 520,63 520,60 Z"
              fill="white"
              stroke="none"
              animate={{ opacity: [0.25, 1, 0.25], scale: [0.75, 1.05, 0.75] }}
              transition={{ duration: 3.8, delay: 1.2, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Floating Clouds */}
            <motion.path
              d="M 180,130 Q 190,110 205,115 Q 215,95 235,105 Q 250,95 260,110 Q 270,110 270,120 Q 270,130 180,130 Z"
              stroke="white"
              strokeWidth="1"
              fill="none"
              className="opacity-25"
              animate={{ x: [-20, 20, -20] }}
              transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path
              d="M 550,110 Q 560,90 575,95 Q 585,75 605,85 Q 620,75 630,90 Q 640,90 640,100 Q 640,110 550,110 Z"
              stroke="white"
              strokeWidth="1"
              fill="none"
              className="opacity-20"
              animate={{ x: [20, -20, 20] }}
              transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path
              d="M 330,80 Q 340,60 355,65 Q 365,45 385,55 Q 400,45 410,60 Q 420,60 420,70 Q 420,80 330,80 Z"
              stroke="white"
              strokeWidth="1"
              fill="none"
              className="opacity-18"
              animate={{ x: [-15, 15, -15] }}
              transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>

          {/* Glowing Crescent Moon in the Top-Left Sky */}
          <g>
            {/* Moon Outer Glow */}
            <motion.path
              d="M 130,60 C 90,60 90,120 130,120 C 108,120 108,60 130,60 Z"
              fill="url(#windowGlow)"
              stroke="#fef08a"
              strokeWidth="1.5"
              filter="url(#plateGlow)"
              animate={{
                opacity: [0.4, 0.75, 0.4],
                scale: [0.98, 1.02, 0.98],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ originX: "110px", originY: "90px", rotate: -20 }}
            />
            {/* Sharp Moon Surface */}
            <motion.path
              d="M 130,60 C 90,60 90,120 130,120 C 108,120 108,60 130,60 Z"
              fill="url(#windowGlow)"
              stroke="none"
              animate={{
                opacity: [0.85, 1, 0.85],
                scale: [0.98, 1.02, 0.98],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ originX: "110px", originY: "90px", rotate: -20 }}
            />
          </g>

          {/* Ground line */}
          <line x1="0" y1="520" x2="800" y2="520" strokeWidth="3" strokeDasharray="5 5" className="opacity-40" />
          <line x1="0" y1="525" x2="800" y2="525" strokeWidth="1" />

          {/* Foundation / Steps */}
          <rect x="300" y="500" width="200" height="10" rx="2" />
          <rect x="280" y="510" width="240" height="10" rx="2" />



          {/* Main House Wall Structure filled with Bricks */}
          <rect x="180" y="220" width="440" height="280" rx="4" fill="url(#bricks)" />
          <rect x="180" y="220" width="440" height="280" rx="4" />

          {/* Street Light on the Left */}
          <g>
            {/* Projecting Light Beam onto the street and house wall corner */}
            <motion.polygon
              points="150,305 150,305 250,520 50,520"
              fill="url(#lightBeam)"
              stroke="none"
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Base */}
            <polygon points="112,520 128,520 124,510 116,510" fill="#000000" stroke="white" strokeWidth="2" />
            {/* Post */}
            <line x1="120" y1="510" x2="120" y2="320" stroke="white" strokeWidth="3" />
            {/* Hanging arm */}
            <path d="M 120,320 C 120,270 150,270 150,295" stroke="white" strokeWidth="2" fill="none" />
            {/* Lamp head shade */}
            <polygon points="140,295 160,295 165,302 135,302" fill="#000000" stroke="white" strokeWidth="2" />
            {/* Glowing bulb */}
            <ellipse cx="150" cy="305" rx="7" ry="4" fill="url(#windowGlow)" stroke="white" strokeWidth="1" />
          </g>

          {/* Inkoo Mascot on the Street */}
          <motion.image
            href="/inkoo.png"
            x="130"
            y="470"
            width="50"
            height="50"
            style={{ originX: "155px", originY: "495px" }}
            whileHover={{ scale: 1.1, y: 462 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="cursor-pointer pointer-events-auto"
          />

          {/* Window Projecting Light Beams */}
          <g>
            <motion.polygon
              points="240,390 330,390 370,520 200,520"
              fill="url(#lightBeam)"
              stroke="none"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.polygon
              points="470,390 560,390 600,520 430,520"
              fill="url(#lightBeam)"
              stroke="none"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>

          {/* Roof Structure */}
          <polygon points="150,220 400,80 650,220" />
          {/* Roof details (parallel shingles lines) */}
          <line x1="200" y1="192" x2="600" y2="192" className="opacity-30" />
          <line x1="250" y1="164" x2="550" y2="164" className="opacity-30" />
          <line x1="300" y1="136" x2="500" y2="136" className="opacity-30" />
          
          {/* Chimney */}
          <polygon points="540,160 540,110 580,110 580,183" />
          <line x1="540" y1="125" x2="580" y2="125" className="opacity-50" />
          {/* Moving Chimney Smoke (Procedural Floating Puffs) */}
          <g>
            <motion.path
              d="M560,95 Q550,80 560,65 T550,45"
              stroke="white"
              strokeWidth="1.5"
              fill="none"
              animate={{
                y: [10, -35],
                x: [0, -5, 5, -2],
                opacity: [0, 0.4, 0],
                scale: [0.8, 1.2],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
            <motion.path
              d="M560,95 Q570,80 560,65 T570,45"
              stroke="white"
              strokeWidth="1.5"
              fill="none"
              animate={{
                y: [10, -35],
                x: [0, 5, -5, 2],
                opacity: [0, 0.3, 0],
                scale: [0.7, 1.1],
              }}
              transition={{
                duration: 4,
                delay: 2,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          </g>

          {/* Left Window with breathing warm glow */}
          <g className="group">
            <motion.rect
              x="240"
              y="270"
              width="90"
              height="120"
              rx="6"
              fill="url(#windowGlow)"
              animate={{ fillOpacity: [0.8, 0.95, 0.8] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <rect x="240" y="270" width="90" height="120" rx="6" />
            <line x1="285" y1="270" x2="285" y2="390" />
            <line x1="240" y1="330" x2="330" y2="330" />
            {/* Curtains outline */}
            <path d="M245,275 Q265,300 245,325" className="opacity-50" />
            <path d="M325,275 Q305,300 325,325" className="opacity-50" />
          </g>

          {/* Right Window with breathing warm glow */}
          <g>
            <motion.rect
              x="470"
              y="270"
              width="90"
              height="120"
              rx="6"
              fill="url(#windowGlow)"
              animate={{ fillOpacity: [0.8, 0.95, 0.8] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <rect x="470" y="270" width="90" height="120" rx="6" />
            <line x1="515" y1="270" x2="515" y2="390" />
            <line x1="470" y1="330" x2="560" y2="330" />
            {/* Curtains outline */}
            <path d="M475,275 Q495,300 475,325" className="opacity-50" />
            <path d="M555,275 Q535,300 555,325" className="opacity-50" />
          </g>

          {/* Door Frame */}
          <rect x="340" y="340" width="120" height="160" rx="2" fill="#000000" className="stroke-[3px]" />
          
          {/* Decorative Arch over Door */}
          <path d="M340,340 C340,310 460,310 460,340" className="opacity-60" />

          {/* Hanging Nameplate "Harshu" */}
          {/* Chains */}
          <line x1="380" y1="280" x2="380" y2="300" strokeWidth="1.5" />
          <line x1="420" y1="280" x2="420" y2="300" strokeWidth="1.5" />
          {/* Sign board base */}
          <rect x="360" y="300" width="80" height="25" rx="3" fill="#09090b" stroke="none" />
          {/* Glowing border outline */}
          <motion.rect
            x="360"
            y="300"
            width="80"
            height="25"
            rx="3"
            fill="none"
            stroke="#fef08a"
            strokeWidth="1.5"
            filter="url(#plateGlow)"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <text
            x="400"
            y="317"
            fill="currentColor"
            stroke="none"
            textAnchor="middle"
            fontFamily="monospace"
            fontSize="12"
            fontWeight="bold"
            letterSpacing="1"
          >
            HARSHU
          </text>

          {/* Interior Door Backing (pure black to hide transition artifacts) */}
          <rect x="342" y="342" width="116" height="156" fill="#000000" stroke="none" />

          {/* Interactive Mailbox on the Right */}
          <g
            style={{ pointerEvents: "auto" }}
            className="cursor-pointer group"
            onClick={() => setIsFormOpen(true)}
            onMouseEnter={() => setIsMailboxHovered(true)}
            onMouseLeave={() => setIsMailboxHovered(false)}
          >
            {/* Post */}
            <line x1="660" y1="520" x2="660" y2="450" stroke="white" strokeWidth="2.5" />
            
            {/* Box Body */}
            <rect x="640" y="425" width="40" height="25" rx="3" fill="#000000" stroke="white" strokeWidth="2" />
            <path d="M 640,425 A 20,20 0 0 1 680,425" fill="#000000" stroke="white" strokeWidth="2" />
            
            {/* Front flap door */}
            <path d="M 640,425 L 640,450" stroke="white" strokeWidth="1.5" />
            <circle cx="637" cy="437" r="1.5" fill="white" stroke="none" />

            {/* Letter envelope peeking out */}
            <g transform="translate(628, 420) rotate(-12)">
              <rect width="16" height="10" rx="1.5" fill="#000000" stroke="white" strokeWidth="1.5" />
              <path d="M 0,0 L 8,5 L 16,0" stroke="white" strokeWidth="1.2" fill="none" />
            </g>

            {/* Red Mailbox Flag */}
            <motion.g
              variants={{
                down: { rotate: -90 },
                up: { rotate: 0 }
              }}
              initial="down"
              animate={isMailboxHovered ? "up" : "down"}
              transition={{ type: "spring", stiffness: 180, damping: 12 }}
              style={{ originX: "670px", originY: "438px" }}
            >
              {/* Flag Arm */}
              <line x1="670" y1="438" x2="670" y2="416" stroke="#ef4444" strokeWidth="2" />
              {/* Flag Head */}
              <rect x="670" y="416" width="10" height="7" fill="#ef4444" stroke="none" />
            </motion.g>

            {/* Persistent label on the ground */}
            <text
              x="660"
              y="538"
              fill="currentColor"
              stroke="none"
              textAnchor="middle"
              fontFamily="monospace"
              fontSize="8"
              fontWeight="bold"
              className="opacity-60 transition-opacity duration-300 group-hover:opacity-100"
            >
              [ CONNECT WITH ME ]
            </text>

            {/* Tooltip */}
            <AnimatePresence>
              {isMailboxHovered && (
                <motion.g
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-none"
                >
                  {/* Tooltip border & background */}
                  <rect x="600" y="378" width="120" height="22" rx="4" fill="#09090b" stroke="#fef08a" strokeWidth="1.5" />
                  <text x="660" y="392" fill="#fef08a" stroke="none" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="bold">
                    CONNECT WITH ME
                  </text>
                </motion.g>
              )}
            </AnimatePresence>
          </g>
        </motion.svg>

        {/* 3D Gate Doors Overlay */}
        <div
          className="absolute flex"
          style={{
            width: "15%", // percentage corresponding to door width in SVG
            height: "26.7%", // percentage corresponding to door height in SVG
            left: "42.5%", // centered
            top: "56.7%", // bottom aligned to stairs
            perspective: "800px",
          }}
        >
          {/* Left Gate Panel */}
          <motion.div
            style={{
              width: "50%",
              height: "100%",
              border: "2px solid white",
              borderRightWidth: "1px",
              background: "#09090b",
              originX: 0, // Pivot on left side
              rotateY: leftGateRotateY,
            }}
            className="relative flex items-center justify-end pr-1 text-white"
          >
            {/* Minimalist door design lines */}
            <div className="absolute inset-1 border border-white/20 pointer-events-none" />
            <div className="w-1.5 h-6 border border-white rounded-full mr-1 opacity-70" />
          </motion.div>

          {/* Right Gate Panel */}
          <motion.div
            style={{
              width: "50%",
              height: "100%",
              border: "2px solid white",
              borderLeftWidth: "1px",
              background: "#09090b",
              originX: 1, // Pivot on right side
              rotateY: rightGateRotateY,
            }}
            className="relative flex items-center justify-start pl-1 text-white"
          >
            {/* Minimalist door design lines */}
            <div className="absolute inset-1 border border-white/20 pointer-events-none" />
            <div className="w-1.5 h-6 border border-white rounded-full ml-1 opacity-70" />
          </motion.div>
        </div>
      </motion.div>

      {/* Floating Welcome Text Overlay */}
      <motion.div
        style={{
          opacity: textOpacity,
          scale: textScale,
          filter: textBlur,
        }}
        className="absolute inset-0 flex flex-col items-center justify-center z-10 text-center px-4 pointer-events-none"
      >
        <span className="text-zinc-500 font-mono text-sm tracking-[0.3em] uppercase mb-4">Entering the Domain</span>
        <h2 className="text-4xl md:text-6xl font-bold font-sans text-white tracking-tight leading-tight max-w-2xl drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
          I'm a Full Stack <br/>
          <span className="underline decoration-wavy decoration-zinc-500 underline-offset-8">Web Developer</span>
        </h2>
      </motion.div>

      {/* Contact Form Modal */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/75 backdrop-blur-md pointer-events-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 180, damping: 20 }}
              className="w-full max-w-lg bg-zinc-950 border-2 border-white rounded-2xl p-8 relative shadow-2xl text-white font-mono"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsFormOpen(false)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors cursor-pointer text-base"
              >
                [×] CLOSE
              </button>

              {/* Title */}
              <div className="mb-6 pt-2">
                <span className="text-[9px] tracking-widest text-zinc-500 block uppercase">SYSTEM_LINK://MAILBOX</span>
                <h3 className="text-xl font-bold font-sans tracking-tight mt-1 text-white">CONNECT WITH ME</h3>
              </div>

              {/* Form */}
              <form onSubmit={(e) => { e.preventDefault(); }} className="space-y-4 text-xs">
                <div>
                  <label className="block text-zinc-400 mb-1.5 uppercase tracking-wider text-[10px]">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter identification name"
                    className="w-full bg-black border border-zinc-800 focus:border-white rounded-lg px-4 py-2.5 outline-none transition-colors text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1.5 uppercase tracking-wider text-[10px]">Your Email</label>
                  <input
                    type="email"
                    required
                    placeholder="name@domain.com"
                    className="w-full bg-black border border-zinc-800 focus:border-white rounded-lg px-4 py-2.5 outline-none transition-colors text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1.5 uppercase tracking-wider text-[10px]">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="Topic of discussion"
                    className="w-full bg-black border border-zinc-800 focus:border-white rounded-lg px-4 py-2.5 outline-none transition-colors text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1.5 uppercase tracking-wider text-[10px]">Message</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Write details of message transmission here..."
                    className="w-full bg-black border border-zinc-800 focus:border-white rounded-lg px-4 py-2.5 outline-none transition-colors text-white resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-white text-black border border-white hover:bg-black hover:text-white rounded-lg font-bold tracking-widest transition-all duration-300 cursor-pointer"
                  >
                    TRANSMIT SIGNAL
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
