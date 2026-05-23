import { motion, useMotionValue, useTransform } from "framer-motion";
import { skillTags, heroStats, deliveryMetrics } from "../../data/portfolio";

// --- Framer Motion variants for stagger and fade effects ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

// --- Sub-components to clean up main layout ---

function TechnicalBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden opacity-[0.03]">
      <svg width="100%" height="100%">
        <pattern
          id="pattern-hex"
          x="0"
          y="0"
          width="80"
          height="138.6"
          patternUnits="userSpaceOnUse"
          viewBox="0 0 160 277.2"
        >
          <path
            d="M160 207.8V70c0-2.4-1.3-4.6-3.4-5.8L80.6 2.1c-1.3-.8-2.6-1-3.9-1s-2.6.2-3.9 1L3.4 64.2C1.3 65.4 0 67.6 0 70v137.8c0 2.4 1.3 4.6 3.4 5.8l73.3 42.1c1.3.8 2.6 1 3.9 1s2.6-.2 3.9-1l73.3-42.1c2.1-1.2 3.4-3.4 3.4-5.8zm-15.1-7.2l-64.2 36.9-64.2-36.9V135c1.1.2 2.3.2 3.4.2 11.2 0 20.3-9.1 20.3-20.3S29.1 94.6 17.9 94.6c-1.1 0-2.3 0-3.4.2V77.2l64.2-36.9 64.2 36.9V190c-1.1-.2-2.3-.2-3.4-.2-11.2 0-20.3 9.1-20.3 20.3s9.1 20.3 20.3 20.3c1.1 0 2.3 0 3.4-.2v.6z"
            fill="#E53E3E"
          />
        </pattern>
        <rect fill="url(#pattern-hex)" width="100%" height="100%" />
      </svg>
    </div>
  );
}

function StatCard({ label, value, sub, index }) {
  return (
    <motion.div
      variants={itemVariants}
      className="text-center group border border-zinc-900 bg-[#060606] p-4 rounded-xl hover:border-brand/40 transition-all duration-300"
    >
      <p className="text-xs uppercase tracking-wider mb-2 text-zinc-600 font-medium">
        {label}
      </p>
      {/* Design improvement: Neon glow effect on primary values */}
      <motion.p
        initial={{ scale: 0.8 }}
        whileInView={{ scale: 1 }}
        transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
        className="text-4xl font-extrabold text-brand mb-1 group-hover:drop-shadow-[0_0_8px_#E53E3E] transition-all"
      >
        {value}
      </motion.p>
      <p className="text-xs text-zinc-700">{sub}</p>
    </motion.div>
  );
}

function ProgressBar({ label, value, percent }) {
  return (
    <motion.div variants={itemVariants} className="flex items-center gap-4">
      <span className="text-sm text-zinc-400 w-28 shrink-0 font-mono tracking-tight">
        {label}
      </span>
      <div className="flex-1 h-1.5 bg-zinc-900 rounded-full overflow-hidden relative">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percent}%` }}
          transition={{ duration: 2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-brand to-brand-400 rounded-full"
        />
      </div>
      <span className="text-sm text-brand-400 font-bold w-16 text-right font-mono">
        {value}
      </span>
    </motion.div>
  );
}

export default function Hero() {
  // --- 3D Tilt Hook Setup ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]); // Subtle rotation range
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
      id="hero"
      className="relative bg-white text-black min-h-screen pt-32 pb-24 px-6 overflow-hidden z-10 scroll-mt-24"
    >
      {/* Design improvement: Layered background depth */}
      <TechnicalBackground />
      <div className="absolute inset-0 bg-gradient-to-br from-brand/10 via-transparent to-brand-900/5 z-0" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-center z-10">
        {/* LEFT AREA: Copy (5 cols) */}
        <div className="lg:col-span-5 space-y-12">
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="inline-flex items-center gap-2 border border-brand/20 bg-brand/5 px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-brand animate-pulse shadow-[0_0_10px_#E53E3E]" />
              <p className="text-brand font-bold text-xs tracking-widest uppercase">
                Chief Technology Officer
              </p>
            </div>

            {/* Design improvement: Large, impactful typography with gradient text */}
            <h1 className="text-black text-6xl md:text-7xl font-extrabold leading-[0.95] tracking-tighter uppercase italic">
              Building <br />
              <span className="gradient-text bg-gradient-to-br from-brand via-brand-400 to-white bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(229,62,62,0.3)]">
                scalable
              </span>{" "}
              <br />
              tech for the <br />
              future
            </h1>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-zinc-400 text-lg leading-relaxed max-w-xl font-medium"
          >
            Engineering leader and co-founder driving full-spectrum IT
            services—from web platforms and cloud hosting to SaaS products and
            managed email infrastructure. Bridging visionary strategy with
            precision execution.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 pt-4 z-10 relative"
          >
            {/* Design improvement: High-visibility buttons with hover depth */}
            <a href="#initiatives">
              <button className="bg-brand hover:bg-brand-600 text-white font-extrabold px-10 py-5 rounded-xl shadow-[0_10px_30px_-5px_#E53E3E] transform hover:-translate-y-1 transition-all duration-300 active:scale-95">
                View Initiatives
              </button>
            </a>
            <button className="border border-zinc-800 bg-zinc-950/40 hover:bg-zinc-950/80 text-zinc-100 font-extrabold px-10 py-5 rounded-xl backdrop-blur-sm transition-all duration-300">
              Executive Brief
            </button>
          </motion.div>

          {/* Staggered Tags */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="flex flex-wrap gap-2.5 pt-6"
          >
            {skillTags.map((tag) => (
              <motion.span
                key={tag}
                variants={itemVariants}
                className="px-4 py-1.5 bg-[#080808] border border-zinc-800/80 rounded-full text-xs text-white font-semibold tracking-wide hover:border-brand/30 hover:text-zinc-400 transition-colors"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* RIGHT AREA: Metrics Card (7 cols) */}
        {/* Design improvement: Interactive 3D tilt effect on the card */}
        <motion.div
          variants={itemVariants}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="lg:col-span-7 p-10 bg-[#050505] rounded-3xl border border-zinc-900 shadow-[0_20px_80px_-15px_rgba(0,0,0,0.7)] group"
        >
          <TechnicalBackground /> {/* Layer background inside the card too */}
          <div
            style={{ transform: "translateZ(30px)" }}
            className="grid grid-cols-2 gap-6 relative z-10"
          >
            {heroStats.map((stat, i) => (
              <StatCard key={stat.label} {...stat} index={i} />
            ))}
          </div>
          <motion.div
            style={{ transform: "translateZ(15px)" }}
            className="relative z-10 border-t border-zinc-900 mt-10 pt-10 space-y-5"
          >
            <h3 className="text-zinc-600 text-xs font-bold tracking-[0.2em] uppercase mb-5">
              Delivery Metrics
            </h3>
            {deliveryMetrics.map((metric) => (
              <ProgressBar key={metric.label} {...metric} />
            ))}
          </motion.div>
          {/* Subtle neon outline glow on hover */}
          <div className="absolute inset-0 rounded-3xl group-hover:shadow-[0_0_20px_1px_#E53E3E] transition-all duration-500 opacity-20 pointer-events-none" />
        </motion.div>
      </div>
    </motion.section>
  );
}
