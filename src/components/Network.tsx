import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const cities = [
  { id: "ndls", name: "Delhi", x: 66, y: 28, code: "NDLS", zone: "North", tonnage: "4.2M", desc: "Northern intermodal hub" },
  { id: "bct", name: "Mumbai", x: 38, y: 58, code: "BCT", zone: "West", tonnage: "5.1M", desc: "Port & container corridor" },
  { id: "adi", name: "Ahmedabad", x: 42, y: 40, code: "ADI", zone: "West", tonnage: "2.8M", desc: "Industrial corridor" },
  { id: "hwh", name: "Kolkata", x: 82, y: 48, code: "HWH", zone: "East", tonnage: "3.6M", desc: "Eastern gateway" },
  { id: "mas", name: "Chennai", x: 68, y: 78, code: "MAS", zone: "South", tonnage: "3.1M", desc: "Southern port hub" },
  { id: "sc", name: "Hyderabad", x: 58, y: 66, code: "SC", zone: "South", tonnage: "2.9M", desc: "Central logistics hub" },
  { id: "pune", name: "Pune", x: 42, y: 64, code: "PUNE", zone: "West", tonnage: "2.4M", desc: "Auto & industrial" },
  { id: "sbc", name: "Bengaluru", x: 54, y: 80, code: "SBC", zone: "South", tonnage: "2.7M", desc: "Tech corridor" },
];

const routes: [string, string][] = [
  ["ndls", "adi"],
  ["adi", "bct"],
  ["bct", "pune"],
  ["pune", "sc"],
  ["sc", "mas"],
  ["mas", "sbc"],
  ["ndls", "hwh"],
  ["hwh", "sc"],
  ["ndls", "sc"],
  ["bct", "sc"],
];

export default function Network() {
  const ref = useRef<HTMLDivElement>(null);
  useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState<string | null>(cities[0].id);
  const activeCity = cities.find((c) => c.id === active) ?? cities[0];

  return (
    <section id="network" ref={ref} className="relative bg-[#F5F7FA] py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine opacity-60 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-200" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-slate-200" />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-16 lg:mb-20">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-[#FF7A00]" />
              <span className="text-[11px] font-semibold tracking-[0.32em] text-[#FF7A00] uppercase">
                03 · National Coverage
              </span>
            </div>
            <h2 className="clamp-h2 font-display font-semibold text-[#071A35]">
              A rail network engineered for <span className="italic text-[#114B9B]">industrial India</span>.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[#071A35]/70 text-lg leading-relaxed">
              Eight strategic hubs. Twenty-eight states. One unified freight backbone connecting every major industrial corridor — moving cargo from origin to destination with precision-grade reliability.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-8">
            <div className="relative bg-white rounded-sm border border-slate-200 p-4 lg:p-8 shadow-[0_30px_60px_-30px_rgba(7,26,53,0.25)]">
              <div className="flex items-center justify-between mb-4 text-[11px] font-mono tracking-[0.2em] text-[#071A35]/70">
                <span>NFS · INDIAN RAIL CORRIDOR MAP</span>
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] animate-pulse" />
                  LIVE
                </span>
              </div>

              <div className="relative aspect-[4/3] w-full">
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#114B9B" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#FF7A00" stopOpacity="0.9" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M20,30 Q30,18 48,18 Q68,20 78,30 Q88,38 86,52 Q84,66 74,74 Q66,86 54,88 Q40,90 34,80 Q24,70 22,58 Q18,44 20,30 Z"
                    fill="none"
                    stroke="#071A35"
                    strokeOpacity="0.12"
                    strokeWidth="0.4"
                  />
                  <path
                    d="M20,30 Q30,18 48,18 Q68,20 78,30 Q88,38 86,52 Q84,66 74,74 Q66,86 54,88 Q40,90 34,80 Q24,70 22,58 Q18,44 20,30 Z"
                    fill="#071A35"
                    fillOpacity="0.02"
                  />

                  <g stroke="#071A35" strokeOpacity="0.05" strokeWidth="0.15">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <line key={"h" + i} x1="15" y1={20 + i * 7} x2="90" y2={20 + i * 7} />
                    ))}
                    {Array.from({ length: 10 }).map((_, i) => (
                      <line key={"v" + i} x1={15 + i * 8} y1="18" x2={15 + i * 8} y2="90" />
                    ))}
                  </g>

                  {routes.map(([a, b], i) => {
                    const A = cities.find((c) => c.id === a)!;
                    const B = cities.find((c) => c.id === b)!;
                    const mx = (A.x + B.x) / 2;
                    const my = (A.y + B.y) / 2 + Math.abs(A.y - B.y) * 0.08;
                    const d = "M" + A.x + "," + A.y + " Q" + mx + "," + my + " " + B.x + "," + B.y;
                    const isActive = active === a || active === b;
                    return (
                      <g key={"r" + i}>
                        <motion.path
                          d={d}
                          fill="none"
                          stroke={isActive ? "#FF7A00" : "url(#routeGrad)"}
                          strokeOpacity={isActive ? 1 : 0.55}
                          strokeWidth={isActive ? "0.6" : "0.35"}
                          initial={{ pathLength: 0 }}
                          whileInView={{ pathLength: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
                        />
                        <motion.path
                          d={d}
                          fill="none"
                          stroke="#FF7A00"
                          strokeWidth="0.3"
                          strokeOpacity={isActive ? 0.9 : 0.4}
                          className="cargo-dash"
                        />
                      </g>
                    );
                  })}

                  {cities.map((c) => {
                    const isActive = active === c.id;
                    return (
                      <g key={c.id} className="cursor-pointer" onMouseEnter={() => setActive(c.id)} onClick={() => setActive(c.id)}>
                        <circle cx={c.x} cy={c.y} r="1.8" fill="#FF7A00" fillOpacity="0.25" className="pulse-ring" style={{ transformOrigin: c.x + " " + c.y, transformBox: "fill-box" as any }} />
                        <circle cx={c.x} cy={c.y} r={isActive ? 2.2 : 1.4} fill="#071A35" />
                        <circle cx={c.x} cy={c.y} r={isActive ? 1.4 : 0.8} fill="#FF7A00" />
                        <text x={c.x} y={c.y - 3.4} textAnchor="middle" fontSize="2.2" fontFamily="Inter, sans-serif" fontWeight="600" fill="#071A35">
                          {c.name}
                        </text>
                        <text x={c.x} y={c.y + 4.6} textAnchor="middle" fontSize="1.6" fontFamily="JetBrains Mono, monospace" fill="#114B9B" opacity="0.8">
                          {c.code}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-6 text-[11px] tracking-[0.2em] text-[#071A35]/70 font-medium uppercase">
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#FF7A00]" /> Active Hub</span>
                <span className="flex items-center gap-2"><span className="w-6 h-px bg-gradient-to-r from-[#114B9B] to-[#FF7A00]" /> Rail Corridor</span>
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#071A35]" /> City Node</span>
                <span className="ml-auto font-mono">8 HUBS · 10 CORRIDORS</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#071A35] text-white p-8 rounded-sm"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-[10px] font-mono tracking-[0.3em] text-[#FF7A00]">ACTIVE HUB</div>
                  <div className="text-3xl font-display font-semibold mt-1">{activeCity.name}</div>
                  <div className="text-white/60 text-sm mt-1">{activeCity.desc}</div>
                </div>
                <div className="font-mono text-[11px] text-white/50">{activeCity.code}</div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="border-t border-white/15 pt-4">
                  <div className="text-[10px] tracking-[0.24em] text-white/50 uppercase">Zone</div>
                  <div className="text-lg font-semibold">{activeCity.zone}</div>
                </div>
                <div className="border-t border-white/15 pt-4">
                  <div className="text-[10px] tracking-[0.24em] text-white/50 uppercase">Tonnage</div>
                  <div className="text-lg font-semibold">{activeCity.tonnage}</div>
                </div>
              </div>
              <div className="h-px w-full bg-white/15 relative overflow-hidden">
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "left" }}
                  className="block h-full bg-[#FF7A00]"
                />
              </div>
            </motion.div>

            <div className="bg-white border border-slate-200 rounded-sm">
              <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                <span className="text-[11px] font-mono tracking-[0.24em] text-[#071A35]">NETWORK NODES</span>
                <span className="text-[11px] font-mono text-[#FF7A00]">{cities.length} HUBS</span>
              </div>
              <div className="divide-y divide-slate-100">
                {cities.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setActive(c.id)}
                    className={"w-full flex items-center justify-between p-4 text-left transition-colors " + (active === c.id ? "bg-[#F5F7FA]" : "hover:bg-[#F5F7FA]/50")}
                  >
                    <div className="flex items-center gap-3">
                      <span className={"w-2 h-2 rounded-full " + (active === c.id ? "bg-[#FF7A00]" : "bg-slate-400")} />
                      <div>
                        <div className="text-sm font-semibold text-[#071A35]">{c.name}</div>
                        <div className="text-[11px] tracking-[0.2em] uppercase text-slate-500">{c.zone} · {c.code}</div>
                      </div>
                    </div>
                    <div className="text-[11px] font-mono text-[#114B9B]">{c.tonnage}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-200">
          {[
            { k: "6,800+", v: "Route Kilometres" },
            { k: "450+", v: "Railway Nodes" },
            { k: "28", v: "States Served" },
            { k: "24/7", v: "Ops Centre" },
          ].map((m) => (
            <div key={m.v} className="bg-white p-6">
              <div className="text-3xl lg:text-4xl font-display font-semibold text-[#071A35]">{m.k}</div>
              <div className="text-[11px] tracking-[0.24em] uppercase text-slate-500 mt-2">{m.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
