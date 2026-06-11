import { motion } from "framer-motion";
import OptimizedImage from "./OptimizedImage";

const services = [
  {
    num: "01",
    title: "Rail Freight Transportation",
    desc: "Scheduled and dedicated rail freight services across India's premier industrial corridors — engineered for reliability, tonnage, and on-schedule performance.",
    tag: "Core Service",
    image: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5">
        <rect x="3" y="7" width="18" height="11" rx="1" />
        <path d="M3 11h18M7 18v2M17 18v2M10 18h4" />
        <circle cx="9" cy="14" r="1" fill="currentColor" />
        <circle cx="15" cy="14" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Bulk Cargo Movement",
    desc: "Specialized bulk cargo handling for mining, construction, cement, steel, and agricultural commodities — block rakes, parcel rakes, and dedicated tonnage capacity.",
    tag: "Heavy Industrial",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5">
        <path d="M3 13l9-8 9 8v7H3v-7z" />
        <path d="M7 20v-6h10v6M10 14v3M14 14v3" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Container Logistics",
    desc: "Full-container-load (FCL) and less-than-container-load (LCL) rail logistics with port-to-door connectivity across Mumbai, Chennai, Kolkata, and Gujarat corridors.",
    tag: "International",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5">
        <rect x="3" y="7" width="18" height="12" rx="1" />
        <path d="M7 7v12M12 7v12M17 7v12M3 12h18" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Industrial Freight Solutions",
    desc: "Purpose-built freight programs for manufacturing plants, industrial parks, SEZs, and heavy engineering projects — including ODC and project cargo logistics.",
    tag: "Enterprise",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5">
        <path d="M4 21V9l8-5 8 5v12" />
        <path d="M9 21v-6h6v6M4 13h16" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "Intermodal Transportation",
    desc: "Seamless rail-road connectivity combining the scale of rail with the flexibility of road — first-mile, last-mile, and cross-modal freight orchestration.",
    tag: "Multi-Modal",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5">
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
        <path d="M3 17V9h6l3-4h6l3 4v8M9 17h6" />
      </svg>
    ),
  },
  {
    num: "06",
    title: "Cargo Handling & Distribution",
    desc: "End-to-end cargo handling, warehousing, terminal operations, and last-mile distribution — delivering integrated supply chain execution at national scale.",
    tag: "Last Mile",
    image: "https://images.unsplash.com/photo-1553413719-875875291720?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5">
        <path d="M3 7h13v10H3zM16 10h4l2 3v4h-6" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </svg>
    ),
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="relative bg-[#F5F7FA] py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine opacity-40 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-200" />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-16 lg:mb-20">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-[#FF7A00]" />
              <span className="text-[11px] font-semibold tracking-[0.32em] text-[#FF7A00] uppercase">
                05 · Freight Solutions
              </span>
            </div>
            <h2 className="clamp-h2 font-display font-semibold text-[#071A35]">
              Six freight solutions. <span className="italic text-[#114B9B]">One industrial standard.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[#071A35]/70 text-lg leading-relaxed">
              Each solution is engineered to address a specific class of freight movement — backed by rail-grade infrastructure, operational discipline, and nationwide visibility.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((s, i) => (
            <motion.article
              key={s.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group flex flex-col bg-white border border-slate-200 overflow-hidden transition-all duration-500 hover:border-[#071A35]/30 hover:shadow-[0_40px_60px_-30px_rgba(7,26,53,0.25)] rounded-sm"
            >
              {/* Image banner area */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#071A35]/5">
                <div className="w-full h-full transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out will-change-transform">
                  <OptimizedImage
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                  />
                </div>
                {/* Visual shading overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071A35]/40 via-transparent to-[#071A35]/10 pointer-events-none" />
                {/* Floating Tag */}
                <div className="absolute top-4 right-4 bg-[#071A35]/90 text-white font-mono text-[9px] tracking-[0.25em] uppercase px-3 py-1.5 rounded-sm backdrop-blur-md border border-white/10 shadow-sm z-20">
                  {s.tag}
                </div>
              </div>

              {/* Text detail area */}
              <div className="p-6 lg:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="text-[11px] font-mono tracking-[0.3em] text-slate-400">
                      / {s.num}
                    </div>
                    <div className="w-10 h-10 bg-[#071A35]/5 group-hover:bg-[#FF7A00] text-[#071A35] group-hover:text-white flex items-center justify-center transition-colors duration-500 rounded-sm">
                      {s.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-display font-semibold text-[#071A35] leading-tight mb-3">
                    {s.title}
                  </h3>
                  <p className="text-[#071A35]/70 text-sm leading-relaxed mb-6">
                    {s.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-5 border-t border-slate-100 group-hover:border-[#071A35]/10 transition-colors">
                  <span className="text-[12px] font-semibold tracking-[0.22em] text-[#071A35] uppercase">
                    Explore Solution
                  </span>
                  <span className="relative flex items-center justify-center w-8 h-8 border border-slate-200 group-hover:border-[#FF7A00] group-hover:bg-[#FF7A00] transition-all duration-500 rounded-sm">
                    <svg className="w-3.5 h-3.5 text-[#071A35] group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
