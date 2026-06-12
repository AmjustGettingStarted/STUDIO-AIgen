"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FRAME_COUNT = 161;
const pad = (n: number) => String(n).padStart(3, "0");

const annotations = [
  {
    id: "a1",
    show: 0.1,
    hide: 0.3,
    pos: "top-[20%] left-[5%] md:left-[8%]",
    text: "Scroll-driven experiences",
    sub: "Built frame by frame",
  },
  {
    id: "a2",
    show: 0.35,
    hide: 0.55,
    pos: "top-[30%] right-[5%] md:right-[8%]",
    text: "Physics-based motion",
    sub: "Powered by Framer Motion",
  },
  {
    id: "a3",
    show: 0.62,
    hide: 0.82,
    pos: "bottom-[25%] left-[5%] md:left-[8%]",
    text: "Premium digital craft",
    sub: "Every pixel intentional",
  },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const tickingRef = useRef(false);
  const currentFrameRef = useRef(0);

  const [loaded, setLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set());
  const prevVisibleIdsRef = useRef("");

  // Preload frames
  useEffect(() => {
    let loadedCount = 0;
    const imgs: HTMLImageElement[] = [];
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/frames/ezgif-frame-${pad(i)}.jpg`;
      img.onload = () => {
        loadedCount++;
        setLoadProgress(loadedCount / FRAME_COUNT);
        if (loadedCount === FRAME_COUNT) setLoaded(true);
      };
      img.onerror = () => {
        loadedCount++;
        setLoadProgress(loadedCount / FRAME_COUNT);
        if (loadedCount === FRAME_COUNT) setLoaded(true);
      };
      imgs.push(img);
    }
    framesRef.current = imgs;
  }, []);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = framesRef.current[index];
    if (!img || !img.naturalWidth) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = cw / ch;

    let drawW = 0,
      drawH = 0;
    if (canvasRatio > imgRatio) {
      drawW = cw;
      drawH = cw / imgRatio;
    } else {
      drawH = ch;
      drawW = ch * imgRatio;
    }

    if (window.innerWidth <= 768) {
      drawW *= 1.3;
      drawH *= 1.3;
    }

    const drawX = (cw - drawW) / 2;
    const drawY = (ch - drawH) / 2;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, []);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    drawFrame(currentFrameRef.current);
  }, [drawFrame]);

  useEffect(() => {
    if (!loaded) return;
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [loaded, resizeCanvas]);

  useEffect(() => {
    if (!loaded) return;
    drawFrame(0);

    const handleScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      requestAnimationFrame(() => {
        const section = sectionRef.current;
        if (!section) {
          tickingRef.current = false;
          return;
        }
        const rect = section.getBoundingClientRect();
        const scrollable = section.offsetHeight - window.innerHeight;
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));

        // Frame
        const frameIndex = Math.min(
          FRAME_COUNT - 1,
          Math.floor(progress * FRAME_COUNT)
        );
        if (frameIndex !== currentFrameRef.current) {
          currentFrameRef.current = frameIndex;
          drawFrame(frameIndex);
        }

        // Hero text fade
        if (heroTextRef.current) {
          heroTextRef.current.style.opacity = String(
            Math.max(0, 1 - progress / 0.08)
          );
        }

        // Cards
        const newVisible = new Set<string>();
        for (const ann of annotations) {
          if (progress >= ann.show && progress < ann.hide)
            newVisible.add(ann.id);
        }
        const newIds = [...newVisible].sort().join(",");
        if (newIds !== prevVisibleIdsRef.current) {
          prevVisibleIdsRef.current = newIds;
          setVisibleCards(newVisible);
        }

        tickingRef.current = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loaded, drawFrame]);

  return (
    <>
      {/* Loading overlay */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-zinc-950"
          >
            <span className="mb-6 text-xs font-mono tracking-widest text-zinc-500 uppercase">
              Loading experience
            </span>
            <div className="w-48 h-0.5 bg-zinc-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-indigo-500 to-violet-500"
                style={{ width: `${loadProgress * 100}%` }}
              />
            </div>
            <span className="mt-3 text-xs font-mono text-zinc-600">
              {Math.round(loadProgress * 100)}%
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <section
        ref={sectionRef}
        className="scroll-animation relative"
        style={{ height: "400vh" }}
      >
        <div
          className="sticky top-0 h-screen overflow-hidden"
          style={{ willChange: "transform", transform: "translateZ(0)" }}
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full"
            style={{ willChange: "contents", transform: "translateZ(0)" }}
          />

          {/* Hero text */}
          <div
            ref={heroTextRef}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-20"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 20 }}
              transition={{
                type: "spring",
                stiffness: 80,
                damping: 20,
                delay: 0.3,
              }}
            >
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/40 px-3 py-1.5 text-[10px] font-medium tracking-wider text-zinc-500 uppercase shadow-sm backdrop-blur-md">
                ✦ Premium digital studio
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.05] tracking-tighter text-zinc-950 max-w-[18ch] mx-auto">
                We craft things that move people
              </h1>
              <p className="mt-6 text-lg text-zinc-500 max-w-[42ch] mx-auto leading-relaxed">
                Scroll-driven experiences, premium motion design, and digital
                products built to last.
              </p>
            </motion.div>

            {/* Scroll hint */}
            {loaded && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
              >
                <span className="text-[10px] tracking-widest text-zinc-400 uppercase">
                  Scroll
                </span>
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="h-6 w-4 rounded-full border-2 border-zinc-300 flex items-start justify-center pt-1"
                >
                  <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="h-1.5 w-1.5 rounded-full bg-zinc-400"
                  />
                </motion.div>
              </motion.div>
            )}
          </div>

          {/* Annotation cards */}
          {annotations.map((ann) => (
            <div
              key={ann.id}
              className={`absolute ${ann.pos} transition-all duration-400 ${
                visibleCards.has(ann.id)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-5"
              }`}
            >
              <div className="card-surface px-4 py-3 max-w-[200px]">
                <p className="text-xs font-semibold text-zinc-900">
                  {ann.text}
                </p>
                <p className="text-[11px] text-zinc-500 mt-0.5">{ann.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
