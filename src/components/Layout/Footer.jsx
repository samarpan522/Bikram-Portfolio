import { cto } from "../../data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 md:py-16 px-6 border-t border-black/10 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-10 md:gap-12">
        {/* Left: Branding - Centered on mobile, Left-aligned on desktop */}
        <div className="space-y-4 text-center md:text-left flex flex-col items-center md:items-start">
          <div className="flex items-center gap-3">
            <h2 className="text-xl md:text-2xl font-black tracking-tighter text-black uppercase">
              {cto.name}
            </h2>
            <span className="h-[16px] md:h-[20px] w-[2px] bg-red-600 rotate-12"></span>
            <span className="text-red-600 text-[10px] md:text-xs tracking-[0.4em] font-bold uppercase">
              CTO
            </span>
          </div>
          <p className="text-[9px] md:text-[10px] text-gray-500 uppercase tracking-[0.3em] font-medium max-w-[280px] md:max-w-[300px] leading-relaxed">
            Architecting Scalable Systems{" "}
            <span className="text-red-600">&</span> Leading Technical Strategy
          </p>
        </div>

        {/* Right: Navigation & Legal */}
        <div className="flex flex-col items-center md:items-end gap-6 md:gap-8 w-full md:w-auto">
          {/* Nav links: Wrapped/Centered on mobile, spaced row on desktop */}
          <nav className="flex flex-wrap justify-center gap-6 md:gap-10 text-[10px] md:text-[11px] uppercase tracking-widest font-bold">
            <a
              href={`mailto:${cto.email}`}
              className="text-black hover:text-red-600 transition-colors duration-300"
            >
              Contact
            </a>
            <a
              href={cto.linkedin}
              className="text-black hover:text-red-600 transition-colors duration-300"
            >
              LinkedIn
            </a>
            <a
              href={cto.github}
              className="text-black hover:text-red-600 transition-colors duration-300"
            >
              Architecture
            </a>
          </nav>

          {/* Copyright: Center border/text on mobile */}
          <div className="text-center md:text-right border-t border-black/5 pt-6 md:pt-4 w-full">
            <p className="text-black/40 font-medium text-[9px] md:text-[10px] tracking-[0.2em] uppercase">
              © {currentYear} ·{" "}
              <span className="text-red-600 font-bold">
                Built with Precision
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
