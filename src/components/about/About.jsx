import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

import { executiveStats } from "../../data/portfolio";

export default function About() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Responsive Check
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // 5-Second Auto-Slide Logic
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % executiveStats.length);
    }, 5000); // Set exactly to 5 seconds
    return () => clearInterval(timer);
  }, [isPaused, index]);

  const handleNavClick = (newIndex) => {
    setDirection(newIndex > index ? 1 : -1);
    setIndex(newIndex);
  };

  const mouseX = useSpring(useMotionValue(0), { damping: 25, stiffness: 200 });
  const mouseY = useSpring(useMotionValue(0), { damping: 25, stiffness: 200 });

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const current = executiveStats[index];

  // Motion Variants for the Sliding Effect
  const slideVariants = {
    enter: (direction) => ({
      x: isMobile ? 0 : direction > 0 ? "100%" : "-100%",
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
      },
    },
    exit: (direction) => ({
      x: isMobile ? 0 : direction > 0 ? "-100%" : "100%",
      opacity: 0,
      scale: 0.9,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
      },
    }),
  };

  return (
    <section
      id="about"
      onMouseMove={handleMouseMove}
      className="relative bg-white py-20 lg:py-32 px-6 overflow-hidden min-h-screen flex items-center group/section"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage: `linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
            maskImage:
              "radial-gradient(circle at center, black, transparent 80%)",
          }}
        />
        <motion.div
          className="absolute inset-0 z-0 opacity-0 group-hover/section:opacity-100 transition-opacity duration-1000 hidden lg:block"
          style={{
            background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(220, 38, 38, 0.05), transparent 80%)`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: Nav System */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-[2px] w-12 bg-red-600" />
              <p className="text-red-500 font-mono text-[10px] tracking-[0.5em] uppercase font-bold">
                System Architecture
              </p>
            </div>

            <h2 className="text-5xl lg:text-8xl font-black text-black tracking-tighter uppercase leading-[0.8] mb-12">
              Core <br />
              <span className="text-neutral-900 stroke-text">Intel</span>
            </h2>

            <div className="space-y-6">
              {executiveStats.map((stat, i) => (
                <button
                  key={i}
                  onClick={() => handleNavClick(i)}
                  className="group/btn flex items-center gap-6 w-full text-left"
                >
                  <span
                    className={`font-mono text-xs transition-colors duration-500 ${index === i ? "text-red-600" : "text-black/50"}`}
                  >
                    0{i + 1}
                  </span>
                  <div className="flex-1">
                    <p
                      className={`text-sm lg:text-base font-bold uppercase tracking-[0.2em] transition-all duration-500 ${
                        index === i
                          ? "text-black translate-x-2"
                          : "text-black/60 group-hover/btn:text-black/80"
                      }`}
                    >
                      {stat.title}
                    </p>
                    <div className="relative h-[1px] w-full bg-neutral-900 mt-2">
                      <motion.div
                        animate={{ width: index === i ? "100%" : "0%" }}
                        className="absolute h-full bg-red-600 shadow-[0_0_10px_#dc2626]"
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: The Sliding Card */}
          <div
            className="lg:col-span-7 order-1 lg:order-2 w-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative h-[450px] lg:h-[500px] w-full overflow-hidden">
              <AnimatePresence mode="popLayout" custom={direction}>
                <motion.div
                  key={index}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute inset-0 rounded-2xl border border-zinc-200 bg-white/50 backdrop-blur-3xl p-8 lg:p-14 flex flex-col justify-between shadow-2xl"
                >
                  {/* Visual Accents */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-600 shadow-[2px_0_15px_#dc2626]" />

                  <div className="relative z-10">
                    <header className="flex justify-between items-center mb-12">
                      <span className="font-mono text-[10px] text-red-500 tracking-[0.4em] font-bold">
                        MODULE_ACTIVE // 0{index + 1}
                      </span>
                      <div className="flex gap-1">
                        {[...Array(3)].map((_, i) => (
                          <div
                            key={i}
                            className="w-1.5 h-1.5 rounded-full bg-black/10"
                          />
                        ))}
                      </div>
                    </header>

                    <h3 className="text-4xl lg:text-6xl font-bold text-black mb-6 tracking-tighter uppercase">
                      {current.title}
                    </h3>
                    <p className="text-lg lg:text-xl text-black/70 leading-relaxed font-light italic border-l border-black/10 pl-8">
                      &ldquo;{current.body}&rdquo;
                    </p>
                  </div>

                  {/* Footer UI & 5s Timer Bar */}
                  <div className="relative z-10">
                    <div className="flex justify-between items-end mb-4 font-mono text-[9px] text-black/40 tracking-widest uppercase">
                      <span>Sync_Status: Optimized</span>
                      <span>
                        {index + 1} / {executiveStats.length}
                      </span>
                    </div>
                    <div className="h-[2px] w-full bg-white/5 relative overflow-hidden">
                      <motion.div
                        key={`timer-${index}`}
                        initial={{ left: "-100%" }}
                        animate={{ left: "0%" }}
                        transition={{ duration: 5, ease: "linear" }}
                        className="absolute inset-0 bg-red-600 shadow-[0_0_15px_#dc2626]"
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
  .stroke-text {
    -webkit-text-stroke: 1px rgba(255, 255, 255, 0.05);
  }
`}
      </style>
    </section>
  );
}
