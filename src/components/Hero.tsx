import { useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import OptimizedImage from "./OptimizedImage";

const words = ["Moving Freight", "Across India's", "Industrial Backbone."];

interface HeroProps {
  isLoaded: boolean;
}

export default function Hero({ isLoaded }: HeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "80px"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => {
    if (!ref.current || !isLoaded) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        yPercent: 120,
        opacity: 0,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.18,
        delay: 0.2,
      });
      gsap.from(".hero-sub", { y: 30, opacity: 0, duration: 1, ease: "power3.out", delay: 0.8 });
      gsap.from(".hero-meta", { y: 20, opacity: 0, duration: 1, ease: "power3.out", delay: 1.0, stagger: 0.1 });
      gsap.from(".hero-cta", { y: 40, opacity: 0, duration: 1, ease: "power3.out", delay: 1.2, stagger: 0.12 });
      gsap.from(".hero-ticker", { x: 60, opacity: 0, duration: 1.2, ease: "power3.out", delay: 1.4 });
    }, ref);
    return () => ctx.revert();
  }, [inView, isLoaded]);

  return (
    <section id="top" ref={ref} className="relative h-screen min-h-[720px] w-full overflow-hidden bg-[#071A35] text-white">
      {/* Cinematic background image */}
      <motion.div
        style={{ y: bgY, scale: bgScale, willChange: "transform" }}
        className="absolute inset-0 -z-0"
      >
        <OptimizedImage
          src="https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1920&q=80"
          alt="Freight train at dusk"
          loading="eager"
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071A35] via-[#071A35]/80 to-[#071A35]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071A35] via-transparent to-[#071A35]/60" />
      </motion.div>

      {/* Animated rail lines */}
      <div className="absolute bottom-0 left-0 right-0 h-40 opacity-30 pointer-events-none">
        <div className="absolute bottom-10 left-0 right-0 h-px bg-white/40" />
        <div className="absolute bottom-16 left-0 right-0 h-px bg-white/20" />
        <div className="absolute bottom-4 left-0 right-0 h-px bg-[#FF7A00]/60" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-[0.12] pointer-events-none" />
      <div className="absolute inset-0 noise" />

      {/* Top brand bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="absolute top-24 left-0 right-0 z-10 hidden lg:block"
      >
        <div className="max-w-[1440px] mx-auto px-12 flex items-center justify-between text-[11px] tracking-[0.3em] font-medium text-white/70">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#FF7A00] animate-pulse" />
            LIVE OPERATIONS · EST. 1998
          </div>
          <div className="hidden xl:flex items-center gap-8">
            <span>ISO 9001:2015</span>
            <span className="w-1 h-1 rounded-full bg-white/40" />
            <span>MINISTRY OF RAILWAYS EMPANELLED</span>
            <span className="w-1 h-1 rounded-full bg-white/40" />
            <span>GOVT. OF INDIA</span>
          </div>
          <div className="font-mono">
            {new Date().toLocaleDateString("en-IN", { weekday: "short", day: "2-digit", month: "short", year: "numeric" }).toUpperCase()}
          </div>
        </div>
      </motion.div>

      {/* Main content */}
      <motion.div style={{ y: contentY, opacity: fade }} className="relative z-10 h-full flex items-center">
        <div className="max-w-[1440px] mx-auto w-full px-6 lg:px-12 pt-20">
          <div className="max-w-4xl">
            {/* Eyebrow */}
            <div className="hero-meta flex items-center gap-4 mb-10">
              <div className="h-px w-14 bg-[#FF7A00]" />
              <span className="text-[12px] font-semibold tracking-[0.38em] text-[#FF7A00] uppercase">
                National Rail Freight Network
              </span>
            </div>

            {/* Headline */}
            <h1 className="clamp-hero font-display font-semibold text-white mb-10">
              {words.map((w, i) => (
                <span key={i} className="block overflow-hidden">
                  <span className="hero-line inline-block">
                    {i === 2 ? (
                      <>
                        <span className="text-white">Industrial </span>
                        <span className="text-gradient-orange italic">Backbone.</span>
                      </>
                    ) : (
                      w
                    )}
                  </span>
                </span>
              ))}
            </h1>

            {/* Subhead */}
            <p className="hero-sub text-lg lg:text-xl text-white/75 max-w-2xl leading-relaxed font-light">
              A premium rail freight network moving industrial cargo, containerized goods, and bulk commodities across every major corridor of India — on schedule, on scale, on trust.
            </p>

            {/* CTAs */}
            <div className="hero-cta mt-12 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="btn-premium group relative inline-flex items-center gap-3 bg-[#FF7A00] hover:bg-[#ff8a22] text-white text-[12px] font-semibold tracking-[0.26em] uppercase px-8 py-5 transition-all duration-500 hover:shadow-[0_20px_40px_-10px_rgba(255,122,0,0.55)]"
              >
                Request Freight Quote
                <svg className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </a>
              <a
                href="#solutions"
                className="btn-premium group inline-flex items-center gap-3 border border-white/30 hover:border-white text-white text-[12px] font-semibold tracking-[0.26em] uppercase px-8 py-5 transition-all duration-500 hover:bg-white/5"
              >
                Explore Solutions
                <span className="relative flex items-center justify-center w-6 h-6">
                  <span className="absolute inset-0 rounded-full border border-white/40 group-hover:scale-125 transition-transform duration-500" />
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                </span>
              </a>
            </div>

            {/* Bottom meta strip */}
            <div className="hero-meta mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl">
              {[
                { k: "28+", v: "States Connected" },
                { k: "450+", v: "Railway Nodes" },
                { k: "98.4%", v: "On-Time Delivery" },
                { k: "24/7", v: "Ops Command" },
              ].map((m) => (
                <div key={m.v} className="border-l border-white/20 pl-5">
                  <div className="text-2xl lg:text-3xl font-display font-semibold text-white">{m.k}</div>
                  <div className="text-[11px] tracking-[0.22em] uppercase text-white/60 mt-1">{m.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right side indicator */}
      <div className="hidden xl:flex absolute right-12 top-1/2 -translate-y-1/2 flex-col items-center gap-6 text-white/60 text-[10px] tracking-[0.3em] font-medium z-10">
        <span className="[writing-mode:vertical-rl] rotate-180">SCROLL TO EXPLORE NETWORK</span>
        <span className="w-px h-24 bg-white/30 relative overflow-hidden">
          <motion.span
            className="absolute top-0 left-0 w-full bg-[#FF7A00]"
            style={{ height: "40%" }}
            animate={{ y: ["0%", "180%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </div>

      {/* Ticker */}
      <div className="hero-ticker absolute bottom-0 left-0 right-0 border-t border-white/15 bg-[#071A35]/60 backdrop-blur-md z-10 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-5 flex items-center gap-6">
          <div className="flex items-center gap-3 shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#FF7A00] animate-pulse" />
            <span className="text-[11px] tracking-[0.3em] font-semibold text-white uppercase">Live Movement</span>
          </div>
          <div className="overflow-hidden flex-1">
            <div className="marquee-track flex gap-16 whitespace-nowrap text-[12px] tracking-[0.2em] text-white/70 font-mono">
              {Array.from({ length: 2 }).map((_, j) => (
                <div key={j} className="flex gap-16">
                  <span>▸ NDLS → MAS · 42 WAGONS IN TRANSIT</span>
                  <span>▸ BCT → KOLKATA · CONTAINER BLOCK TRAIN DEPARTED</span>
                  <span>▸ HWH → PUNE · BULK CARGO SCHEDULED 22:40</span>
                  <span>▸ SC → AHMEDABAD · 98.7% RELIABILITY INDEX</span>
                  <span>▸ SBC → DELHI · INTERMODAL HUB ACTIVE</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
