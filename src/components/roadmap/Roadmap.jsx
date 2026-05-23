import { motion } from "framer-motion";
import { roadmapPhases } from "../../data/portfolio";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Roadmap() {
  return (
    <section
      id="roadmap"
      className="bg-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 sm:mb-24">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            <p className="text-brand font-bold text-[10px] tracking-[0.3em] uppercase">
              Innovation Roadmap
            </p>
          </div>
          <h2 className="text-black text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-none mb-6">
            The <span className="text-brand">plan</span> is clear
          </h2>
          <p className="text-zinc-500 text-sm sm:text-base max-w-2xl mx-auto font-medium leading-relaxed px-4">
            A phased journey from strong foundations to a regional IT ecosystem
            — transparent, structured, and accountable.
          </p>
        </div>

        {/* Roadmap Grid/Timeline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="relative"
        >
          {/* Connecting Line (Desktop Only) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-zinc-300 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {roadmapPhases.map((item, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className={`relative p-8 rounded-3xl border transition-all duration-500 ${
                  item.status === "current"
                    ? "bg-white border-brand shadow-[0_0_30px_-10px_rgba(229,62,62,0.2)]"
                    : "bg-zinc-50 border-zinc-200 opacity-60 hover:opacity-100 hover:border-zinc-300"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 lg:top-1/2 lg:-translate-y-1/2 lg:-left-3 lg:translate-x-0">
                  <div
                    className={`w-3 h-3 rounded-full border-2 border-black ${
                      item.status === "current"
                        ? "bg-brand scale-125 shadow-[0_0_10px_#E53E3E]"
                        : item.status === "completed"
                          ? "bg-emerald-500"
                          : "bg-zinc-800"
                    }`}
                  />
                </div>

                {/* Phase Info */}
                <header className="mb-6">
                  <p
                    className={`text-[10px] font-bold tracking-widest uppercase mb-1 ${
                      item.status === "current" ? "text-brand" : "text-zinc-600"
                    }`}
                  >
                    {item.phase} · {item.year}
                  </p>
                  <h3 className="text-black text-2xl font-bold tracking-tight italic uppercase">
                    {item.title}
                  </h3>
                </header>

                {/* List Items */}
                <ul className="space-y-3">
                  {item.items.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3 group">
                      <span
                        className={`mt-1.5 text-xs ${
                          item.status === "current"
                            ? "text-brand"
                            : "text-zinc-400"
                        }`}
                      >
                        →
                      </span>
                      <span className="text-black/70 text-sm font-medium group-hover:text-black transition-colors">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
