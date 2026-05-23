import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cto } from "../../data/portfolio";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Initiatives", href: "#initiatives" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-black/10 py-3 shadow-sm"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#hero"
          className="flex items-center gap-3 group cursor-pointer"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="relative">
            <div className="w-11 h-11 rounded-xl bg-red-600 text-white flex items-center justify-center text-sm font-black tracking-tighter shadow-lg group-hover:shadow-red-300 transition-all duration-300">
              {cto.initials}
            </div>

            <div className="absolute -top-1 -left-1 w-2 h-2 border-l border-t border-black/30 group-hover:border-red-500 transition-colors" />
          </div>

          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-black flex items-center gap-2">
              {cto.name}

              <span className="w-1 h-1 bg-red-600 rounded-full" />

              <span className="text-neutral-500 font-medium">CTO</span>
            </span>

            <span className="text-[10px] font-mono tracking-[0.3em] text-neutral-500 uppercase">
              Systems Architecture
            </span>
          </div>
        </motion.a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-4 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-neutral-600 hover:text-black transition-all duration-300 relative group"
            >
              {l.label}

              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-red-600 group-hover:w-1/2 transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 text-black"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <div className="w-6 h-5 flex flex-col justify-between items-end">
            <span
              className={`h-[2px] bg-black transition-all duration-300 ${
                mobileOpen ? "w-6 rotate-45 translate-y-[9px]" : "w-6"
              }`}
            />

            <span
              className={`h-[2px] bg-red-600 transition-all duration-300 ${
                mobileOpen ? "opacity-0" : "w-4"
              }`}
            />

            <span
              className={`h-[2px] bg-black transition-all duration-300 ${
                mobileOpen ? "w-6 -rotate-45 -translate-y-[9px]" : "w-5"
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: 1,
              height: "100vh",
            }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 bg-white/95 backdrop-blur-2xl flex flex-col items-center justify-center lg:hidden"
          >
            {/* Close Button */}
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-6 right-6 text-black hover:text-red-600 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            {navLinks.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setMobileOpen(false)}
                className="text-3xl font-black text-black uppercase tracking-tight mb-6 hover:text-red-600"
              >
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
