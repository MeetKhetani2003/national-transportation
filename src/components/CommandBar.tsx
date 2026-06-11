import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function useCountUp(target: number, duration = 2200, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return value;
}

const metrics = [
  {
    label: "Active Freight Routes",
    value: 186,
    suffix: "+",
    sub: "Nationwide rail corridors",
    delta: "+12 this quarter",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5">
        <path d="M3 12h6l3-8 4 16 3-8h2" />
      </svg>
    ),
  },
  {
    label: "Cargo Movement Capacity",
    value: 12.4,
    decimals: 1,
    prefix: "",
    suffix: "M",
    sub: "Tonnes per annum",
    delta: "+8.2% YoY",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5">
        <rect x="3" y="8" width="18" height="10" rx="1" />
        <path d="M3 12h18M7 18v2M17 18v2" />
        <circle cx="8" cy="14" r="1" />
        <circle cx="16" cy="14" r="1" />
      </svg>
    ),
  },
  {
    label: "Transit Reliability",
    value: 98.4,
    decimals: 1,
    suffix: "%",
    sub: "On-schedule performance",
    delta: "ISO 9001:2015",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    label: "Coverage Regions",
    value: 28,
    suffix: " States",
    sub: "Industrial corridors served",
    delta: "Pan-India Network",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18" />
      </svg>
    ),
  },
];

export default function CommandBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section ref={ref} className="relative -mt-20 lg:-mt-28 z-30 px-6 lg:px-12 pb-24">
      <div className="max-w-[1320px] mx-auto">
        <div className="glass-panel rounded-sm p-6 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8 lg:mb-10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#FF7A00] animate-pulse" />
                <span className="text-[11px] font-semibold tracking-[0.32em] text-[#071A35] uppercase">
                  Live Freight Command
                </span>
              </div>
              <h2 className="text-2xl lg:text-3xl font-display font-semibold text-[#071A35]">
                Operations Dashboard · National Network
              </h2>
            </div>
            <div className="text-right text-[11px] font-mono tracking-[0.2em] text-[#114B9B]/80">
              <div>REFRESHED · {new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</div>
              <div className="mt-1">NODE · NFS-HQ-01 / NEW DELHI</div>
            </div>
          </div>

          {/* Metrics grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200/70 rounded-sm overflow-hidden">
            {metrics.map((m, i) => (
              <MetricCard key={m.label} index={i} data={m} inView={inView} />
            ))}
          </div>

          {/* Bottom status bar */}
          <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[11px] tracking-[0.22em] text-[#071A35]/70 font-medium uppercase">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />All Systems Nominal</span>
              <span className="hidden md:inline w-px h-3 bg-slate-300" />
              <span>Network Uptime 99.98%</span>
              <span className="hidden md:inline w-px h-3 bg-slate-300" />
              <span>22 Active Corridors</span>
            </div>
            <div className="font-mono text-[#114B9B]">
              DATA INTEGRITY · VERIFIED · NFS-OPS-2026
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricCard({
  data,
  inView,
  index,
}: {
  data: (typeof metrics)[number];
  inView: boolean;
  index: number;
}) {
  const val = useCountUp(data.value, 2000 + index * 200, inView);
  const decimals = (data as any).decimals ?? 0;
  const formatted = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="group relative bg-white p-6 lg:p-8 transition-all duration-500 hover:bg-[#F5F7FA]"
    >
      <div className="flex items-start justify-between mb-8">
        <div className="w-10 h-10 flex items-center justify-center bg-[#071A35] text-white group-hover:bg-[#FF7A00] transition-colors duration-500">
          {data.icon}
        </div>
        <div className="text-[10px] font-mono tracking-[0.2em] text-emerald-600 font-semibold">
          {data.delta}
        </div>
      </div>
      <div className="flex items-baseline gap-1 mb-3">
        <span className="text-4xl lg:text-5xl font-display font-semibold text-[#071A35] tabular-nums">
          {formatted}
        </span>
        <span className="text-xl font-display font-medium text-[#FF7A00]">{data.suffix}</span>
      </div>
      <div className="text-[13px] font-semibold tracking-[0.18em] text-[#071A35] uppercase mb-2">
        {data.label}
      </div>
      <div className="text-[12px] text-slate-500">{data.sub}</div>

      {/* Animated bar */}
      <div className="mt-6 h-px w-full bg-slate-200 relative overflow-hidden">
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 + index * 0.1 }}
          style={{ transformOrigin: "left" }}
          className="absolute inset-y-0 left-0 w-[80%] bg-gradient-to-r from-[#071A35] via-[#114B9B] to-[#FF7A00]"
        />
      </div>
    </motion.div>
  );
}
