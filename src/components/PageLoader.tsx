"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PageLoaderProps {
  onComplete: () => void;
  onRevealStart?: () => void;
}

export default function PageLoader({ onComplete, onRevealStart }: PageLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });

  useEffect(() => {
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => {
        setIsDone(true);
        if (onRevealStart) onRevealStart();
        // Delay callback to allow split animation to complete
        setTimeout(onComplete, 1200);
      }, 500);
      return () => clearTimeout(timer);
    }

    // Simulate realistic loading increments
    const duration = 2000; // 2 seconds total loading
    const intervalTime = 30;
    const steps = duration / intervalTime;
    
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        
        // Non-linear increase for premium loading feel
        let increment = 1 + Math.random() * 3;
        if (prev > 80 && prev < 90) {
          increment = 0.5 + Math.random() * 1; // slow down near completion
        } else if (prev > 90) {
          increment = 2 + Math.random() * 4; // speed up at the end
        }
        
        const next = prev + increment;
        return next >= 100 ? 100 : Math.floor(next);
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [progress, onComplete]);

  const { width, height } = dimensions;
  const midX = width / 2;

  // Define points for a jagged crack down the center
  const p1 = { x: midX, y: 0 };
  const p2 = { x: midX + 5, y: height * 0.15 };
  const p3 = { x: midX - 15, y: height * 0.3 };
  const p4 = { x: midX + 20, y: height * 0.45 };
  const p5 = { x: midX - 25, y: height * 0.6 };
  const p6 = { x: midX + 15, y: height * 0.75 };
  const p7 = { x: midX - 5, y: height * 0.9 };
  const p8 = { x: midX, y: height };

  const crackPath = `M ${p1.x},${p1.y} L ${p2.x},${p2.y} L ${p3.x},${p3.y} L ${p4.x},${p4.y} L ${p5.x},${p5.y} L ${p6.x},${p6.y} L ${p7.x},${p7.y} L ${p8.x},${p8.y}`;
  const leftPath = `M 0,0 L ${p1.x},${p1.y} L ${p2.x},${p2.y} L ${p3.x},${p3.y} L ${p4.x},${p4.y} L ${p5.x},${p5.y} L ${p6.x},${p6.y} L ${p7.x},${p7.y} L ${p8.x},${p8.y} L 0,${height} Z`;
  const rightPath = `M ${width},0 L ${p1.x},${p1.y} L ${p2.x},${p2.y} L ${p3.x},${p3.y} L ${p4.x},${p4.y} L ${p5.x},${p5.y} L ${p6.x},${p6.y} L ${p7.x},${p7.y} L ${p8.x},${p8.y} L ${width},${height} Z`;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black select-none">
      {/* Percentage Text: Fades out just before split */}
      <AnimatePresence>
        {!isDone && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(8px)" }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 flex flex-col items-center justify-center z-20 text-white font-mono"
          >
            <div className="text-sm uppercase tracking-[0.2em] text-zinc-500 mb-2">Initializing</div>
            <div className="text-7xl font-bold font-sans tracking-tighter">
              {progress}<span className="text-zinc-500 text-4xl">%</span>
            </div>
            <div className="w-48 h-[1px] bg-zinc-800 mt-6 relative overflow-hidden">
              <motion.div 
                className="absolute left-0 top-0 bottom-0 bg-white"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cracked Halves */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Left Side Panel */}
        <motion.path
          d={leftPath}
          fill="#09090b" // zinc-950
          animate={isDone ? { x: -width / 2 - 200, opacity: 0 } : { x: 0 }}
          transition={{ duration: 1.2, ease: [0.85, 0, 0.15, 1] }}
        />

        {/* Right Side Panel */}
        <motion.path
          d={rightPath}
          fill="#09090b" // zinc-950
          animate={isDone ? { x: width / 2 + 200, opacity: 0 } : { x: 0 }}
          transition={{ duration: 1.2, ease: [0.85, 0, 0.15, 1] }}
        />

        {/* The Crack Line itself */}
        <motion.path
          d={crackPath}
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeDasharray={height * 1.5}
          // Animates the drawing of the crack line based on progress
          initial={{ strokeDashoffset: height * 1.5 }}
          animate={{ strokeDashoffset: height * 1.5 * (1 - progress / 100) }}
          transition={{ ease: "easeOut", duration: 0.1 }}
        />
      </svg>
    </div>
  );
}
