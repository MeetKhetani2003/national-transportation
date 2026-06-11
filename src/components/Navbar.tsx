import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Solutions", href: "#solutions" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-slate-200/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#top" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 bg-[#071A35] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#114B9B] to-[#071A35]" />
              <svg viewBox="0 0 24 24" className="relative w-5 h-5 text-[#FF7A00]" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="4" y="8" width="16" height="9" rx="1" />
                <path d="M4 11h16M8 17l-2 3M16 17l2 3" />
                <circle cx="9" cy="14" r="1" fill="currentColor" />
                <circle cx="15" cy="14" r="1" fill="currentColor" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className={`text-[11px] tracking-[0.32em] font-medium ${scrolled ? "text-[#071A35]" : "text-white"}`}>
                NATIONAL
              </div>
              <div className={`text-[13px] font-semibold tracking-[0.18em] ${scrolled ? "text-[#071A35]" : "text-white"}`}>
                FREIGHT SERVICES
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`link-premium text-[13px] font-medium tracking-[0.18em] uppercase transition-colors ${
                  scrolled ? "text-[#1A1A1A]" : "text-white/90"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <div className={`text-right leading-tight ${scrolled ? "text-[#1A1A1A]" : "text-white"}`}>
              <div className="text-[10px] tracking-[0.28em] opacity-70">NATIONAL LINE</div>
              <div className="text-sm font-semibold">1800 123 7344</div>
            </div>
            <a
              href="#contact"
              className="btn-premium group relative inline-flex items-center gap-2 bg-[#FF7A00] hover:bg-[#ff8a22] text-white text-[12px] font-semibold tracking-[0.22em] uppercase px-6 py-4 transition-all duration-500"
            >
              Freight Quote
              <svg className="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className={`lg:hidden w-11 h-11 flex items-center justify-center ${scrolled ? "text-[#071A35]" : "text-white"}`}
          >
            <div className="relative w-5 h-4">
              <span className={`absolute left-0 right-0 h-[2px] bg-current transition-all ${open ? "top-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 right-0 h-[2px] bg-current top-1/2 -translate-y-1/2 transition-all ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 right-0 h-[2px] bg-current transition-all ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-white border-t border-slate-200"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-[#071A35] text-lg font-medium tracking-wide border-b border-slate-100 pb-4"
                >
                  {l.label}
                </a>
              ))}
              <a href="#contact" className="btn-premium inline-flex items-center justify-center gap-2 bg-[#FF7A00] text-white text-[12px] font-semibold tracking-[0.22em] uppercase px-6 py-4 mt-2">
                Request Freight Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
