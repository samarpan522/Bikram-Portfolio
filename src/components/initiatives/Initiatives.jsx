import { motion } from "framer-motion";
import { initiatives } from "../../data/portfolio";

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

export default function Initiatives() {
  return (
    <section
      id="initiatives"
      className="bg-white py-24 px-4 sm:px-6 lg:px-8 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            <p className="text-brand font-bold text-[10px] tracking-[0.3em] uppercase">
              High-impact initiatives
            </p>
          </div>
          <h2 className="text-black text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-none">
            Where tech <span className="text-brand">moves the needle</span>
          </h2>
          <p className="text-zinc-500 mt-6 text-sm sm:text-base max-w-xl mx-auto font-medium leading-relaxed">
            Current and envisioned works that define the company&apos;s
            trajectory and signal confidence to every client.
          </p>
        </div>

        {/* Initiatives List */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="space-y-4"
        >
          {initiatives.map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="group relative grid md:grid-cols-12 items-center gap-8 p-8 sm:p-10 bg-white border border-zinc-200 rounded-2xl hover:border-zinc-300 transition-all duration-300"
            >
              {/* Left Side: Content (8 columns) */}
              <div className="md:col-span-8 space-y-4">
                <div className="inline-block px-3 py-1 rounded-md bg-brand/5 border border-brand/20">
                  <p className="text-brand font-bold text-[9px] tracking-widest uppercase">
                    {item.tag}
                  </p>
                </div>
                <h3 className="text-black text-2xl sm:text-3xl font-bold tracking-tight">
                  {item.title}
                </h3>
                <p className="text-zinc-500 text-sm sm:text-base leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </div>

              {/* Right Side: Timeline/Status (4 columns) */}
              <div className="md:col-span-4 text-right flex flex-col justify-center items-end border-t md:border-t-0 md:border-l border-zinc-200 pt-6 md:pt-0 md:pl-8">
                <div className="mb-4">
                  <p className="text-brand text-3xl sm:text-4xl font-black italic uppercase leading-none tracking-tighter">
                    {item.target}
                  </p>
                  <p className="text-zinc-600 text-[10px] font-bold tracking-widest mt-1 uppercase">
                    {item.targetLabel || item.targetSub}
                  </p>
                </div>
                <div>
                  <p
                    className={`text-xl sm:text-2xl font-black italic uppercase leading-none tracking-tighter ${item.statusColor}`}
                  >
                    {item.status}
                  </p>
                  <p className="text-zinc-600 text-[10px] font-bold tracking-widest mt-1 uppercase">
                    Status
                  </p>
                </div>
              </div>

              {/* Subtle hover accent line */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-0 group-hover:h-1/2 bg-brand transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
