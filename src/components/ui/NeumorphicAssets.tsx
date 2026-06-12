"use client";
import { motion } from "framer-motion";

const pillShadow =
  "0px 0.7px 0.7px -0.67px rgba(0,0,0,0.08), 0px 1.8px 1.8px -1.33px rgba(0,0,0,0.08), 0px 3.6px 3.6px -2px rgba(0,0,0,0.07), inset 0px 2px 1px 0px rgba(255,255,255,1)";

// Rotating orb with orbiting badge
export function OrbVisual() {
  return (
    <div className="relative flex items-center justify-center h-full min-h-[200px]">
      {/* Outer ring */}
      <div className="absolute w-36 h-36 rounded-full border border-zinc-200/80" />
      <div className="absolute w-48 h-48 rounded-full border border-dashed border-zinc-200/50" />
      {/* Center orb */}
      <div
        className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-mono font-semibold"
        style={{ boxShadow: "0 0 40px rgba(99,102,241,0.35), inset 0 2px 4px rgba(255,255,255,0.25)" }}
      >
        AI
      </div>
      {/* Orbiting badge */}
      <motion.div
        className="absolute w-48 h-48"
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      >
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-zinc-700 flex items-center gap-1"
          style={{ boxShadow: pillShadow }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
          Processing
        </div>
      </motion.div>
    </div>
  );
}

// Animated bar chart
export function BarChartVisual() {
  const bars = [
    { heights: [40, 80, 55, 100, 65], delay: 0 },
    { heights: [70, 45, 90, 60, 85], delay: 0.4 },
    { heights: [55, 95, 40, 75, 50], delay: 0.8 },
    { heights: [85, 60, 75, 45, 95], delay: 1.2 },
    { heights: [60, 75, 50, 85, 70], delay: 0.6 },
  ];

  return (
    <div className="flex items-end gap-2 h-28 px-2">
      {bars.map((bar, i) => (
        <div key={i} className="flex-1 flex flex-col justify-end">
          <motion.div
            className="w-full rounded-t-md bg-gradient-to-t from-indigo-500 to-violet-400"
            animate={{ height: bar.heights.map(h => `${h}%`) }}
            transition={{
              height: { duration: 12, repeat: Infinity, repeatType: "loop", ease: "easeInOut", delay: bar.delay },
            }}
          />
        </div>
      ))}
    </div>
  );
}

// 3D spinning cube
export function CubeVisual() {
  const faceStyle = {
    position: "absolute" as const,
    width: 80,
    height: 80,
    background: "rgba(255,255,255,0.9)",
    border: "1px solid rgba(0,0,0,0.08)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
    backfaceVisibility: "hidden" as const,
  };

  return (
    <div className="flex items-center justify-center h-full min-h-[160px]">
      <div style={{ perspective: 400 }}>
        <motion.div
          style={{ transformStyle: "preserve-3d", width: 80, height: 80, position: "relative" }}
          animate={{ rotateX: [0, 360], rotateY: [0, 360] }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        >
          <div style={{ ...faceStyle, transform: "translateZ(40px)" }}>✦</div>
          <div style={{ ...faceStyle, transform: "rotateY(180deg) translateZ(40px)" }}>◈</div>
          <div style={{ ...faceStyle, transform: "rotateY(90deg) translateZ(40px)" }}>⬡</div>
          <div style={{ ...faceStyle, transform: "rotateY(-90deg) translateZ(40px)" }}>◎</div>
          <div style={{ ...faceStyle, transform: "rotateX(90deg) translateZ(40px)" }}>△</div>
          <div style={{ ...faceStyle, transform: "rotateX(-90deg) translateZ(40px)" }}>□</div>
        </motion.div>
      </div>
    </div>
  );
}

// Typewriter visual
export function TypewriterVisual() {
  const phrases = ["Scroll animations", "Motion systems", "Digital products", "Brand experiences"];
  const [phraseIdx, setPhraseIdx] = React.useState(0);
  const [displayed, setDisplayed] = React.useState("");
  const [deleting, setDeleting] = React.useState(false);

  React.useEffect(() => {
    const current = phrases[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 55);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 30);
    } else {
      setDeleting(false);
      setPhraseIdx(p => (p + 1) % phrases.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, phraseIdx]);

  return (
    <div className="flex flex-col gap-3 h-full justify-center px-1">
      <p className="text-[10px] tracking-widest text-zinc-400 uppercase">We build</p>
      <p className="text-xl font-semibold tracking-tight text-zinc-900 min-h-[2rem] flex items-center">
        {displayed}
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
          className="ml-0.5 inline-block w-0.5 h-5 bg-indigo-500 rounded-full"
        />
      </p>
      <p className="text-xs text-zinc-500 max-w-[28ch] leading-relaxed">
        Premium experiences that convert, impress, and last.
      </p>
    </div>
  );
}

import React from "react";
