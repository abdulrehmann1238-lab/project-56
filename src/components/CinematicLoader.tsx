"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CinematicLoaderProps {
  onComplete: () => void;
}

const LOADING_STEPS = [
  { progress: 0, text: "Initializing Core Workspace Engine" },
  { progress: 18, text: "Loading Automation Framework" },
  { progress: 38, text: "Mapping Workflow Database Schemas" },
  { progress: 58, text: "Preparing Layout Templates & Variable Bindings" },
  { progress: 75, text: "Connecting Secured Cloud Storage Modules" },
  { progress: 92, text: "Verifying Authentication & Security Audits" },
  { progress: 100, text: "Workspace Ready" }
];

export default function CinematicLoader({ onComplete }: CinematicLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  // Animate progress and step changes
  useEffect(() => {
    const duration = 4000; // 4 seconds loading
    const intervalTime = 40;
    const steps = duration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setProgress(prev => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          // Wait a brief second at 100% and then complete
          setTimeout(() => {
            onComplete();
          }, 800);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    // Determine current step index based on progress
    const activeStep = LOADING_STEPS.reduce((acc, step, index) => {
      if (progress >= step.progress) {
        return index;
      }
      return acc;
    }, 0);
    setStepIndex(activeStep);
  }, [progress]);

  // SVG drawing variants for the premium logo construction
  const pathVariants: any = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (custom: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay: custom * 0.3, duration: 1.5, ease: "easeInOut" as const },
        opacity: { delay: custom * 0.3, duration: 0.5 }
      }
    })
  };

  const nodeVariants: any = {
    hidden: { scale: 0, opacity: 0 },
    visible: (custom: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: custom * 0.2 + 0.8,
        type: "spring",
        stiffness: 80,
        damping: 15
      }
    })
  };

  const lineVariants: any = {
    hidden: { x2: 100, y2: 100, opacity: 0 },
    visible: (custom: { delay: number; x2: number; y2: number }) => ({
      x2: custom.x2,
      y2: custom.y2,
      opacity: 0.3,
      transition: {
        delay: custom.delay,
        duration: 1,
        ease: "easeOut" as const
      }
    })
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.98 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-warm text-brand-navy select-none"
    >
      {/* Background cinematic particles/gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[40%] left-[20%] w-[60%] h-[60%] rounded-full bg-radial from-brand-sand/15 to-transparent blur-[120px]" />
        <div className="absolute -bottom-[40%] right-[20%] w-[60%] h-[60%] rounded-full bg-radial from-brand-sky/10 to-transparent blur-[120px]" />
      </div>

      <div className="relative flex flex-col items-center max-w-md px-6 text-center">
        {/* Animated Vector Logo Construction */}
        <div className="relative w-32 h-32 mb-16">
          <svg className="w-full h-full" viewBox="0 0 200 200" fill="none">
            {/* Outer Drawing Circle (Thin, Elegant) */}
            <motion.circle
              cx="100"
              cy="100"
              r="80"
              stroke="#e7e5e4"
              strokeWidth="0.75"
              variants={pathVariants}
              initial="hidden"
              animate="visible"
              custom={0}
            />
            <motion.circle
              cx="100"
              cy="100"
              r="80"
              stroke="#5b7c99"
              strokeWidth="1.5"
              strokeDasharray="40 160"
              variants={pathVariants}
              initial="hidden"
              animate="visible"
              custom={0.5}
              className="origin-center"
              style={{ rotate: progress * 3.6 }}
            />

            {/* Connecting lines between nodes */}
            <motion.line
              x1="60"
              y1="80"
              x2="100"
              y2="140"
              stroke="#78716c"
              strokeWidth="0.75"
              variants={lineVariants}
              initial="hidden"
              animate="visible"
              custom={{ delay: 1, x2: 100, y2: 140 }}
            />
            <motion.line
              x1="100"
              y1="140"
              x2="140"
              y2="80"
              stroke="#78716c"
              strokeWidth="0.75"
              variants={lineVariants}
              initial="hidden"
              animate="visible"
              custom={{ delay: 1.3, x2: 140, y2: 80 }}
            />
            <motion.line
              x1="140"
              y1="80"
              x2="60"
              y2="80"
              stroke="#78716c"
              strokeWidth="0.75"
              variants={lineVariants}
              initial="hidden"
              animate="visible"
              custom={{ delay: 1.6, x2: 60, y2: 80 }}
            />

            {/* Dynamic Signal pulses moving along the lines */}
            {progress > 40 && (
              <motion.circle
                r="3"
                fill="#5e9c97"
                animate={{
                  cx: [60, 100, 140, 60],
                  cy: [80, 140, 80, 80],
                }}
                transition={{
                  duration: 3,
                  ease: "easeInOut",
                  repeat: Infinity
                }}
              />
            )}

            {/* Node 1: Input (Records) */}
            <motion.circle
              cx="60"
              cy="80"
              r="8"
              fill="#faf7f2"
              stroke="#475569"
              strokeWidth="2"
              variants={nodeVariants}
              initial="hidden"
              animate="visible"
              custom={1}
            />
            <motion.circle
              cx="60"
              cy="80"
              r="4"
              fill="#475569"
              variants={nodeVariants}
              initial="hidden"
              animate="visible"
              custom={1.1}
            />

            {/* Node 2: Logic (AI Engine) */}
            <motion.circle
              cx="140"
              cy="80"
              r="8"
              fill="#faf7f2"
              stroke="#5e9c97"
              strokeWidth="2"
              variants={nodeVariants}
              initial="hidden"
              animate="visible"
              custom={2}
            />
            <motion.circle
              cx="140"
              cy="80"
              r="4"
              fill="#5e9c97"
              variants={nodeVariants}
              initial="hidden"
              animate="visible"
              custom={2.1}
            />

            {/* Node 3: Storage (Cloud Save) */}
            <motion.circle
              cx="100"
              cy="140"
              r="8"
              fill="#faf7f2"
              stroke="#5b7c99"
              strokeWidth="2"
              variants={nodeVariants}
              initial="hidden"
              animate="visible"
              custom={3}
            />
            <motion.circle
              cx="100"
              cy="140"
              r="4"
              fill="#5b7c99"
              variants={nodeVariants}
              initial="hidden"
              animate="visible"
              custom={3.1}
            />
          </svg>

          {/* Core Central Glow */}
          <div className="absolute inset-0 m-auto w-10 h-10 bg-brand-stone/10 rounded-full blur-md animate-pulse" />
        </div>

        {/* Morphing Typography for Status Messages */}
        <div className="h-10 mb-2 relative w-64 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={stepIndex}
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="text-xs font-mono font-medium uppercase tracking-[0.25em] text-brand-slate"
            >
              {LOADING_STEPS[stepIndex].text}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Elegant Progress System */}
        <div className="relative w-48 h-[1px] bg-brand-stone/35 overflow-hidden rounded-full mb-3">
          <motion.div
            className="absolute left-0 top-0 bottom-0 bg-brand-blue-muted"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Digital Percentage Display */}
        <motion.span
          className="text-[10px] font-mono tracking-widest text-brand-stone-dark"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          {Math.min(Math.round(progress), 100)}%
        </motion.span>
      </div>
    </motion.div>
  );
}
