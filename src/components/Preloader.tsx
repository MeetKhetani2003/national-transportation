import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

const statusMessages = [
  "INITIALIZING LOGISTICS CORE...",
  "CONNECTING PAN-INDIA RAIL CORRIDORS...",
  "MAPPING ACTIVE MULTIMODAL HUBS...",
  "SYNCING LIVE FREIGHT OPERATIONS...",
  "SYSTEMS NOMINAL. ESTABLISHING PROTOCOLS..."
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState(statusMessages[0]);
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // 1. Simulate progress count-up
    let currentProgress = 0;
    const duration = 2000; // 2 seconds total minimum load time
    const intervalTime = 30;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      currentProgress += step + Math.random() * 2;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(timer);
        // Let it stay at 100% for a brief moment before exit
        setTimeout(() => {
          triggerExitAnimation();
        }, 300);
      }
      const rounded = Math.min(100, Math.floor(currentProgress));
      setProgress(rounded);

      // Update status messages based on percentage
      if (rounded < 25) {
        setStatusText(statusMessages[0]);
      } else if (rounded < 50) {
        setStatusText(statusMessages[1]);
      } else if (rounded < 75) {
        setStatusText(statusMessages[2]);
      } else if (rounded < 95) {
        setStatusText(statusMessages[3]);
      } else {
        setStatusText(statusMessages[4]);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const triggerExitAnimation = () => {
    if (!containerRef.current) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      // Premium split or slide animation
      gsap.timeline({
        onComplete: () => {
          setIsVisible(false);
          onComplete();
        }
      })
      .to(".preloader-content", {
        opacity: 0,
        y: -40,
        duration: 0.6,
        ease: "power3.in"
      })
      .to(".preloader-panel-left", {
        xPercent: -100,
        duration: 0.9,
        ease: "power4.inOut"
      }, "-=0.3")
      .to(".preloader-panel-right", {
        xPercent: 100,
        duration: 0.9,
        ease: "power4.inOut"
      }, "-=0.9");
    }, containerRef);

    return () => ctx.revert();
  };

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden pointer-events-none select-none"
    >
      {/* Background Panels splitting from center */}
      <div className="absolute inset-y-0 left-0 w-1/2 bg-[#071A35] preloader-panel-left pointer-events-auto border-r border-white/5" />
      <div className="absolute inset-y-0 right-0 w-1/2 bg-[#071A35] preloader-panel-right pointer-events-auto border-l border-white/5" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-[0.05] pointer-events-none" />
      <div className="absolute inset-0 noise opacity-[0.03] pointer-events-none" />

      {/* Content wrapper */}
      <div className="relative z-10 flex flex-col items-center justify-center max-w-md w-full px-6 preloader-content pointer-events-auto text-white">
        {/* Animated brand emblem */}
        <div className="mb-12 relative flex items-center justify-center w-20 h-20">
          <motion.div
            className="absolute inset-0 rounded-full border border-white/10"
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-2 rounded-full border-t border-[#FF7A00]"
            animate={{ rotate: -360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
          <svg className="w-8 h-8 text-[#FF7A00]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </div>

        {/* Dynamic Track Draw SVG */}
        <div className="w-full h-8 mb-8 relative flex items-center">
          <svg viewBox="0 0 400 30" className="w-full h-full stroke-white/10" fill="none" strokeWidth="2" strokeLinecap="round">
            {/* The parallel rail lines */}
            <line x1="10" y1="10" x2="390" y2="10" />
            <line x1="10" y1="20" x2="390" y2="20" />
            {/* Sleepers */}
            {Array.from({ length: 26 }).map((_, i) => {
              const x = 10 + i * 15;
              return <line key={i} x1={x} y1="10" x2={x} y2="20" className="stroke-white/5" />;
            })}
            
            {/* Active drawing rails based on progress */}
            <motion.line 
              x1="10" 
              y1="10" 
              x2="390" 
              y2="10" 
              className="stroke-[#FF7A00]" 
              strokeDasharray="380"
              strokeDashoffset={380 - (380 * progress) / 100}
            />
            <motion.line 
              x1="10" 
              y1="20" 
              x2="390" 
              y2="20" 
              className="stroke-[#FF7A00]" 
              strokeDasharray="380"
              strokeDashoffset={380 - (380 * progress) / 100}
            />
            {/* Active sleeper drawing */}
            {Array.from({ length: 26 }).map((_, i) => {
              const x = 10 + i * 15;
              const limit = (progress / 100) * 380 + 10;
              if (x > limit) return null;
              return <line key={i} x1={x} y1="10" x2={x} y2="20" className="stroke-[#FF7A00]" />;
            })}
          </svg>
        </div>

        {/* Numeric percentage counter */}
        <div className="flex items-baseline gap-1 mb-3">
          <span
            ref={countRef}
            className="text-5xl font-display font-bold tracking-tight text-white font-mono tabular-nums"
          >
            {progress}
          </span>
          <span className="text-xl font-display font-medium text-[#FF7A00] font-mono">%</span>
        </div>

        {/* Live Status text logs */}
        <div className="h-6 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={statusText}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 0.6 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="text-[10px] font-mono tracking-[0.24em] text-center text-white"
            >
              {statusText}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
