import { motion } from "framer-motion";
import { services } from "../../data/portfolio";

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

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-20 space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            <p className="text-brand font-bold text-[10px] sm:text-xs tracking-[0.2em] uppercase">
              What we offer
            </p>
          </div>
          <h2 className="text-black text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter leading-[0.9]">
            Six service lines. <br className="sm:hidden" />
            <span className="text-brand">One team.</span>
          </h2>
          <p className="text-zinc-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            End-to-end IT services designed to grow with your business — from
            your first domain to your full enterprise stack.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative p-6 sm:p-8 bg-white border border-zinc-200 rounded-2xl sm:rounded-3xl transition-all duration-300 hover:border-brand/40 hover:bg-white/95"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 mb-6 flex items-center justify-center bg-zinc-50 border border-zinc-200 rounded-xl text-lg group-hover:scale-110 group-hover:border-brand/30 transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-black text-lg sm:text-xl font-bold mb-3 group-hover:text-brand transition-colors">
                {service.title}
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <div
                className={`inline-flex px-3 py-1 rounded-md text-[9px] sm:text-[10px] font-bold tracking-widest uppercase ${service.statusColor}`}
              >
                {service.status}
              </div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl sm:rounded-3xl bg-gradient-to-br from-brand/5 to-transparent" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
