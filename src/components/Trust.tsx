import { motion } from "framer-motion";

const pillars = [
  {
    num: "I",
    title: "Cost Efficient Operations",
    desc: "Rail-grade economics reduce per-tonne logistics cost by up to 40% compared to road-only movement — delivering structural savings to industrial supply chains.",
    metric: "40%",
    metricLabel: "Lower logistics cost",
  },
  {
    num: "II",
    title: "Nationwide Connectivity",
    desc: "450+ railway nodes, 28 states, and every major industrial corridor — a unified freight backbone that connects your origin to your destination, directly.",
    metric: "28",
    metricLabel: "States connected",
  },
  {
    num: "III",
    title: "Reliable Transit Scheduling",
    desc: "Precision-grade rail operations with 98.4% on-schedule performance — engineered around industrial production cycles and committed delivery windows.",
    metric: "98.4%",
    metricLabel: "On-time reliability",
  },
  {
    num: "IV",
    title: "Secure Freight Handling",
    desc: "Sealed cargo, chain-of-custody protocols, terminal security, insurance coverage, and 24/7 command-center visibility across the entire movement lifecycle.",
    metric: "24/7",
    metricLabel: "Command centre",
  },
];

export default function Trust() {
  return (
    <section className="relative bg-[#071A35] text-white py-24 lg:py-32 overflow-hidden">
      {/* Background rail grid pattern */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071A35] via-transparent to-[#071A35]" />
      </div>

      {/* Animated rail lines */}
      <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-[#FF7A00]/40 to-transparent" />
      <div className="absolute left-0 right-0 top-[30%] h-px bg-white/5" />
      <div className="absolute left-0 right-0 top-[70%] h-px bg-white/5" />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-16 lg:mb-20">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-[#FF7A00]" />
              <span className="text-[11px] font-semibold tracking-[0.32em] text-[#FF7A00] uppercase">
                07 · Why Industries Trust Us
              </span>
            </div>
            <h2 className="clamp-h2 font-display font-semibold text-white">
              Four reasons industrial India <span className="italic text-[#FF7A00]">chooses rail</span>.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-white/70 text-lg leading-relaxed">
              Trust is earned through consistent performance at scale. These are the four pillars that define why India's largest industrial houses partner with National Freight Services.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-white/10 border border-white/10">
          {pillars.map((p, i) => (
            <motion.article
              key={p.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              whileHover={{ backgroundColor: "rgba(255, 122, 0, 0.04)" }}
              className="group relative bg-[#071A35] p-10 lg:p-14 overflow-hidden transition-colors duration-700"
            >
              {/* Corner accent */}
              <div className="absolute top-0 left-0 w-20 h-px bg-gradient-to-r from-[#FF7A00] to-transparent" />
              <div className="absolute top-0 left-0 w-px h-20 bg-gradient-to-b from-[#FF7A00] to-transparent" />

              <div className="flex items-start justify-between mb-10">
                <div className="font-display text-5xl text-[#FF7A00]/80 font-semibold">{p.num}</div>
                <div className="text-right">
                  <div className="text-4xl lg:text-5xl font-display font-semibold text-white">{p.metric}</div>
                  <div className="text-[10px] tracking-[0.28em] uppercase text-white/50 mt-2">{p.metricLabel}</div>
                </div>
              </div>

              <h3 className="text-2xl lg:text-3xl font-display font-semibold text-white mb-5 leading-tight">{p.title}</h3>
              <p className="text-white/70 leading-relaxed text-base lg:text-lg">{p.desc}</p>

              <div className="mt-10 pt-8 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-[0.28em] uppercase text-white/60">
                  Trust Pillar · {p.num}
                </span>
                <span className="relative flex items-center justify-center w-10 h-10 border border-white/20 group-hover:border-[#FF7A00] group-hover:bg-[#FF7A00] transition-all duration-500">
                  <svg className="w-4 h-4 text-white transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H8M17 7v9" />
                  </svg>
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Credentials bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { k: "ISO 9001:2015", v: "Quality Certified" },
            { k: "MoR", v: "Railways Empanelled" },
            { k: "GOVT. OF INDIA", v: "Registered Vendor" },
            { k: "27 YRS", v: "Operational Legacy" },
          ].map((c, i) => (
            <motion.div
              key={c.k}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="border-l border-white/15 first:border-l-0 pl-4 md:pl-8 first:pl-0 text-left md:text-center"
            >
              <div className="text-[11px] font-mono tracking-[0.28em] text-[#FF7A00] font-semibold">{c.k}</div>
              <div className="text-sm text-white/60 mt-2">{c.v}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
