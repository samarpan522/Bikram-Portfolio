import { motion } from "framer-motion";
import {
  Mail,
  ExternalLink,
  Code,
  MapPin,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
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
  return (
    <motion.section
      id="contact"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      className="bg-[#f8f8f8] py-24 px-4 sm:px-6 lg:px-8 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* LEFT SIDE */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <p className="text-[11px] font-black tracking-[0.2em] uppercase text-red-500">
                {cto.title || "Founder & CEO"}
              </p>
            </div>

            {/* Heading */}
            <div className="space-y-5">
              <h2 className="text-4xl sm:text-6xl font-black italic uppercase tracking-[-0.04em] leading-[0.95] text-slate-900">
                Let’s Build Something
                <br />
                <span className="text-red-500">Exceptional.</span>
              </h2>
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-slate-500 font-medium">
                {cto.bio}
              </p>
            </div>

            {/* Contact Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {/* Email */}
              <a
                href={`mailto:${cto.email}`}
                className="group flex items-center gap-4 p-2 rounded-2xl transition-all duration-300 hover:bg-white hover:shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
              >
                <div className="w-12 h-12 rounded-xl border border-slate-200 bg-white flex items-center justify-center shadow-sm group-hover:border-red-200 group-hover:bg-red-50/30 transition-colors">
                  <Mail className="w-5 h-5 text-slate-700 group-hover:text-red-500 transition-colors" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-black tracking-[0.2em] uppercase text-slate-400 mb-0.5">
                    Email
                  </p>
                  <p className="text-sm font-bold text-slate-900 truncate group-hover:text-red-500 transition-colors">
                    {cto.email || "bikram@archphaze.com"}
                  </p>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={cto.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-2 rounded-2xl transition-all duration-300 hover:bg-white hover:shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
              >
                <div className="w-12 h-12 rounded-xl border border-slate-200 bg-white flex items-center justify-center shadow-sm group-hover:border-red-200 group-hover:bg-red-50/30 transition-colors">
                  <ExternalLink className="w-5 h-5 text-slate-700 group-hover:text-red-500 transition-colors" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-black tracking-[0.2em] uppercase text-slate-400 mb-0.5">
                    LinkedIn
                  </p>
                  <p className="text-sm font-bold text-slate-900 truncate group-hover:text-red-500 transition-colors">
                    Bikram Adhikari
                  </p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-2 rounded-2xl transition-all duration-300 hover:bg-white hover:shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
              >
                <div className="w-12 h-12 rounded-xl border border-slate-200 bg-white flex items-center justify-center shadow-sm group-hover:border-red-200 group-hover:bg-red-50/30 transition-colors">
                  <Code className="w-5 h-5 text-slate-700 group-hover:text-red-500 transition-colors" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-black tracking-[0.2em] uppercase text-slate-400 mb-0.5">
                    GitHub
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 p-2">
                <div className="w-12 h-12 rounded-xl border border-slate-200 bg-white flex items-center justify-center shadow-sm">
                  <MapPin className="w-5 h-5 text-slate-700" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-black tracking-[0.2em] uppercase text-slate-400 mb-0.5">
                    Location
                  </p>
                  <p className="text-sm font-bold text-slate-900 truncate">
                    Kathmandu, Nepal
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 border-t border-slate-200/80 pt-8">
              <div>
                <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  3+
                </h3>
                <p className="mt-1 text-xs text-slate-400 font-bold uppercase tracking-wider">
                  Years Exp
                </p>
              </div>
              <div>
                <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  10+
                </h3>
                <p className="mt-1 text-xs text-slate-400 font-bold uppercase tracking-wider">
                  Shipped
                </p>
              </div>
              <div>
                <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  99%
                </h3>
                <p className="mt-1 text-xs text-slate-400 font-bold uppercase tracking-wider">
                  Success
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="bg-white border border-slate-200/80 rounded-[32px] p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.02)]">
            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                Start a Conversation
              </h3>
              <p className="text-sm sm:text-base text-slate-500 font-medium">
                Fill out the form below and I&apos;ll get back to you within 24
                hours.
              </p>
            </div>

            <form className="mt-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block mb-2 text-xs font-black uppercase tracking-wider text-slate-500">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Write your full name"
                    className="w-full text-sm rounded-xl border border-slate-200 bg-[#fafafa] px-4 py-3.5 outline-none focus:border-red-400 focus:bg-white transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block mb-2 text-xs font-black uppercase tracking-wider text-slate-500">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Write your email"
                    className="w-full text-sm rounded-xl border border-slate-200 bg-[#fafafa] px-4 py-3.5 outline-none focus:border-red-400 focus:bg-white transition-all font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 text-xs font-black uppercase tracking-wider text-slate-500">
                  Company Name
                </label>
                <input
                  type="text"
                  placeholder="Acme Inc."
                  className="w-full text-sm rounded-xl border border-slate-200 bg-[#fafafa] px-4 py-3.5 outline-none focus:border-red-400 focus:bg-white transition-all font-medium"
                />
              </div>

              <div>
                <label className="block mb-2 text-xs font-black uppercase tracking-wider text-slate-500">
                  Project Details
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell me about your project, timeline, and technical challenges..."
                  className="w-full text-sm rounded-xl border border-slate-200 bg-[#fafafa] px-4 py-3.5 outline-none focus:border-red-400 focus:bg-white transition-all resize-none font-medium"
                />
              </div>

              <button
                type="submit"
                className="group flex items-center justify-center gap-3 w-full rounded-xl bg-red-500 hover:bg-red-600 py-4 text-sm font-black uppercase tracking-wider text-white transition-all duration-300 shadow-md shadow-red-500/10 hover:shadow-lg hover:shadow-red-500/20"
              >
                Schedule a Call
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <div className="border-t border-slate-100 pt-6 flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Secured & Confidential
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
