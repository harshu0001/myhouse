"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import PageLoader from "@/components/PageLoader";
import HouseFront from "@/components/HouseFront";
import ScrollHallway from "@/components/ScrollHallway";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isRevealing, setIsRevealing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Track page scroll progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth out scroll progression using a spring transition
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    restDelta: 0.0005,
  });

  // Lock scroll while loading is active
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isLoading]);

  // Handle loading completion
  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  // Scroll indicator opacity (fades out as we scroll past 2%)
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.02], [1, 0]);

  return (
    <div 
      ref={containerRef} 
      // 600vh scroll container to provide a smooth, deep scroll corridor
      className="relative w-full h-[600vh] bg-black text-white"
    >
      {/* Loading Screen Overlay */}
      {isLoading && (
        <PageLoader 
          onComplete={handleLoadingComplete} 
          onRevealStart={() => setIsRevealing(true)} 
        />
      )}

      {/* Main Sticky Window Viewport */}
      <motion.div
        animate={isRevealing ? {
          scale: 1,
          filter: "blur(0px)",
          opacity: 1,
        } : {
          scale: 0.82,
          filter: "blur(16px)",
          opacity: 0,
        }}
        transition={{
          duration: 1.6,
          ease: [0.16, 1, 0.3, 1], // premium out-expo ease
        }}
        className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center bg-black"
      >
        
        {/* Background Grid Accent (Premium tech canvas backdrop) */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,#ffffff_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {/* Resume Button in the Top Right Corner */}
        {!isLoading && (
          <motion.a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            whileHover={{ scale: 1.05, borderColor: "rgba(255, 255, 255, 0.8)" }}
            whileTap={{ scale: 0.95 }}
            className="absolute top-4 right-4 md:top-6 md:right-6 z-40 px-3.5 py-2 md:px-5 md:py-2.5 bg-zinc-950/80 border border-zinc-800 text-white rounded-xl font-mono text-[10px] md:text-xs font-semibold tracking-wider flex items-center gap-1.5 md:gap-2 hover:text-zinc-200 transition-colors shadow-[0_4px_20px_rgba(0,0,0,0.3)] backdrop-blur-md cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-3.5 h-3.5 md:w-4 md:h-4 text-zinc-400"
            >
              <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
              <path d="M14 2v4a2 2 0 0 0 2 2h4" />
              <path d="M10 9H8" />
              <path d="M16 13H8" />
              <path d="M16 17H8" />
            </svg>
            RESUME
          </motion.a>
        )}

        {/* Phase 1.2 & 1.3: 2D House Front & Zoom Text */}
        <HouseFront scrollYProgress={smoothProgress} />

        {/* Phase 1.4: Inside House 3D perspective Hallway with Rooms */}
        <ScrollHallway scrollYProgress={smoothProgress} />

        {/* Subtle Scroll Down Prompt (Visible only at the absolute top once loaded) */}
        {!isLoading && (
          <motion.div
            style={{ opacity: indicatorOpacity }}
            className="absolute bottom-10 flex flex-col items-center gap-2 pointer-events-none z-30 font-mono text-[10px] tracking-[0.3em] uppercase text-zinc-500"
          >
            <span>Scroll to unlock gate</span>
            {/* Animated mouse outline */}
            <div className="w-5 h-8 border border-zinc-600 rounded-full flex items-start justify-center p-1.5 mt-1">
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="w-1 h-1.5 bg-zinc-400 rounded-full"
              />
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
