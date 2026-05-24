import { cto } from "../../data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-white border-t border-zinc-200/80 py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-12 md:gap-6">
        
        {/* Left Side: Identity */}
        <div className="flex flex-col items-center md:items-start space-y-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <h2 className="text-xl md:text-2xl font-black tracking-tight text-black uppercase">
              {cto.name || "Bikram Adhikari"}
            </h2>
            
            {/* Precision Skewed Divider */}
            <span className="h-4 w-[2px] bg-red-600 transform skew-x-[-15deg] block" />
            
            <span className="text-red-600 text-[10px] md:text-xs tracking-[0.35em] font-black uppercase">
              CEO
            </span>
          </div>
          
          <p className="text-[10px] text-zinc-400 uppercase tracking-[0.25em] font-bold leading-relaxed max-w-[290px] md:max-w-sm">
            Architecting Scalable Systems{" "}
            <span className="text-red-600">&</span> Leading Technical Strategy
          </p>
        </div>

        {/* Right Side: Navigation & Editorial Meta */}
        <div className="flex flex-col items-center md:items-end justify-between gap-6 md:gap-8 w-full md:w-auto">
          
          {/* Minimalist Nav Link Cluster */}
          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[10px] md:text-[11px] uppercase tracking-[0.25em] font-black">
            <a
              href={`mailto:${cto.email}`}
              className="text-zinc-900 hover:text-red-600 transition-colors duration-200"
            >
              Contact
            </a>
            <a
              href={cto.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-900 hover:text-red-600 transition-colors duration-200"
            >
              LinkedIn
            </a>
            <a
              href={cto.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-900 hover:text-red-600 transition-colors duration-200"
            >
              Architecture
            </a>
          </nav>

          {/* Clean Meta Group without structural layout shifts */}
          <div className="text-center md:text-right text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-400">
            <p>
              © {currentYear} <span className="text-zinc-200 mx-1.5">•</span>{" "}
              <span className="text-red-600 font-black">
                Built with Precision
              </span>
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}