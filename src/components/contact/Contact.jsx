import { motion } from "framer-motion";
import { cto } from "../../data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Contact() {
  // Gmail Direct Compose Link with Strategic Subject
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${cto.email}&su=Strategic%20Inquiry%20%7C%20Technology%20Partnership`;

  return (
    <motion.section
      id="contact"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      className="bg-white py-20 sm:py-32 px-4 sm:px-6 lg:px-8 scroll-mt-24"
    >
      <div className="max-w-7xl  mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 p-8 sm:p-16 md:p-24 bg-white border border-zinc-200 rounded-sm relative overflow-hidden">
          {/* Executive Background Element */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 blur-[120px] -z-10 opacity-50" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/[0.02] blur-[80px] -z-10" />

          {/* LEFT: The Visionary Heading */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="flex items-center gap-4 justify-center lg:justify-start">
              <span className="w-12 h-[1px] bg-red-600" />
              <p className="text-red-600 font-black text-[10px] tracking-[0.5em] uppercase">
                Strategic Partnership
              </p>
            </div>

            <h2 className="text-black text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85] italic">
              Ready to <br />
              <span className="text-red-600">Architect</span> <br />
              the future?
            </h2>

            <p className="text-zinc-500 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
              Currently accepting inquiries for technical leadership, system
              architecture consultations, and strategic ventures. Let&apos;s
              build something resilient.
            </p>
          </div>

          {/* RIGHT: Action & Location */}
          <div className="lg:col-span-5 flex flex-col gap-10 items-center lg:items-end">
            <div className="w-full space-y-4">
              {/* PRIMARY ACTION: GMAIL COMPOSE */}
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center w-full bg-red-600 hover:bg-red-700 text-white font-black py-6 px-10 transition-all duration-500 overflow-hidden"
              >
                <span className="relative z-10 uppercase tracking-[0.3em] text-xs">
                  Initiate Conversation
                </span>
                <div className="absolute inset-0 w-0 bg-white/10 transition-all duration-500 group-hover:w-full" />
              </a>

              {/* SECONDARY ACTION */}
              <button className="w-full bg-transparent border border-black/20 hover:border-black/40 text-black/70 hover:text-black font-bold py-6 px-10 transition-all duration-300 uppercase tracking-[0.3em] text-[10px]">
                Schedule Strategy Call
              </button>
            </div>

            {/* Sub-details */}
            <div className="text-center lg:text-right space-y-6">
              <div>
                <p className="text-zinc-600 text-[10px] uppercase tracking-[0.3em] font-bold mb-2">
                  Direct Channel
                </p>
                <a
                  href={`mailto:${cto.email}`}
                  className="text-black text-lg font-light hover:text-red-600 transition-colors tracking-tight"
                >
                  {cto.email}
                </a>
              </div>

              <div className="pt-6 border-t border-black/5">
                <p className="text-black/60 text-[11px] font-black uppercase tracking-[0.4em]">
                  Kathmandu <span className="text-red-600 mx-2">/</span> Nepal
                </p>
                <p className="text-black/50 text-[9px] mt-1 font-bold tracking-widest uppercase">
                  Global Deployment Ready
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
