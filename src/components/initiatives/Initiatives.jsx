import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, CheckCircle2, CircleDot } from "lucide-react";
import { initiatives } from "../../data/portfolio";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Initiatives() {
  return (
    <section
      id="initiatives"
      className="relative overflow-hidden bg-[#fafafa] py-28 px-4 sm:px-6 lg:px-8 scroll-mt-24"
    >
      {/* Premium Ambient Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-brand/5 to-transparent blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-24">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-8 h-[1px] bg-brand/40" />
            <p className="text-brand font-black text-[11px] tracking-[0.4em] uppercase">
              High-impact initiatives
            </p>
            <span className="w-8 h-[1px] bg-brand/40" />
          </div>

          <h2 className="text-black text-4xl sm:text-6xl lg:text-7xl font-black italic uppercase tracking-[-0.04em] leading-[0.95] max-w-5xl mx-auto">
            Where tech <span className="text-brand">moves the needle</span>
          </h2>

          <p className="text-zinc-500 mt-6 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-medium">
            Current and envisioned works defining our trajectory and cementing
            ecosystem capability.
          </p>
        </div>

        {/* Unified Card Rows */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="flex flex-col gap-5"
        >
          {initiatives.map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl border border-zinc-200/80 bg-white p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:border-zinc-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.04)]"
            >
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                {/* Main Content Info */}
                <div className="lg:col-span-8 flex flex-col items-start">
                  {/* Category Tag */}
                  <span className="text-brand text-[10px] font-black uppercase tracking-[0.25em] mb-4 bg-brand/[0.04] px-3 py-1 rounded-md border border-brand/10">
                    {item.tag}
                  </span>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 leading-tight">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-zinc-600 text-sm sm:text-base leading-relaxed max-w-3xl">
                    {item.description}
                  </p>
                </div>

                {/* Right Timeline Meta Block (Cleaned up & highly aligned) */}
                <div className="lg:col-span-4 flex items-center lg:justify-end gap-6 lg:border-l lg:border-zinc-100 lg:pl-10 h-full">
                  {/* Year Box */}
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 flex items-center gap-1 mb-1">
                      <Calendar size={11} className="text-zinc-400" /> Target
                    </span>
                    <span className="text-4xl sm:text-5xl font-black italic tracking-tighter text-zinc-950">
                      {item.target}
                    </span>
                  </div>

                  {/* Vertical Divider within right side */}
                  <div className="h-10 w-px bg-zinc-200" />

                  {/* Status Indicator */}
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-2">
                      Status
                    </span>
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase border ${
                        item.isLive
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200/60"
                          : "bg-zinc-100 text-zinc-600 border-zinc-200"
                      }`}
                    >
                      {item.isLive ? (
                        <CheckCircle2 size={12} className="text-emerald-600" />
                      ) : (
                        <CircleDot
                          size={12}
                          className="text-zinc-400 animate-pulse"
                        />
                      )}
                      {item.status}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
