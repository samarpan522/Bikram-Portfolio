import { motion } from "framer-motion";
import { techStack } from "../../data/portfolio";

export default function Stack() {
  return (
    <section
      id="stack"
      className="bg-white py-24 px-4 sm:px-6 lg:px-8 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            <p className="text-brand font-bold text-[10px] tracking-[0.3em] uppercase">
              Technology Stack
            </p>
          </div>
          <h2 className="text-black text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-none mb-6">
            Technology <span className="text-black/40">Stack</span>
          </h2>
          <p className="text-zinc-500 text-sm sm:text-base max-w-xl font-medium leading-relaxed">
            Platforms, architecture patterns, and engineering capabilities
            underpinning every service we offer.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techStack.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`p-8 rounded-2xl bg-white border transition-all duration-300 ${
                group.highlight
                  ? "border-brand/40 shadow-[0_0_20px_-10px_rgba(229,62,62,0.3)]"
                  : "border-zinc-200 hover:border-zinc-300"
              }`}
            >
              <h3 className="text-brand font-bold text-sm tracking-wide mb-6 uppercase">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-zinc-50 border border-zinc-200 rounded-md text-[11px] font-medium text-zinc-700 hover:text-black hover:border-zinc-300 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
