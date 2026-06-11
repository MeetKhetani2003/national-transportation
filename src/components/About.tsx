import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import OptimizedImage from "./OptimizedImage";

const pillars = [
  {
    num: "01",
    title: "Rail Transportation Expertise",
    desc: "Decades of specialized rail freight operations with deep integration into India's railway logistics ecosystem — delivering precision-grade movement at scale.",
    bullets: ["Dedicated freight corridors", "Block rakes & parcel trains", "Specialized rolling stock"],
  },
  {
    num: "02",
    title: "Nationwide Reach",
    desc: "A unified network of 450+ railway nodes connecting industrial corridors, port hubs, and manufacturing belts across 28 states — end-to-end visibility on every consignment.",
    bullets: ["Pan-India corridor network", "Multi-modal last-mile", "Port connectivity"],
  },
  {
    num: "03",
    title: "Industrial Logistics Solutions",
    desc: "Purpose-built freight solutions for heavy industry, manufacturing, mining, construction, and retail supply chains — engineered for reliability, cost efficiency, and scale.",
    bullets: ["Bulk & container cargo", "Project logistics", "End-to-end visibility"],
  },
];

export default function About() {
  const imgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section id="about" className="relative bg-white py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-200" />
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <div ref={imgRef} className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <motion.div style={{ y, scale: 1.08, willChange: "transform" }} className="absolute inset-0">
                <OptimizedImage
                  src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1000&q=80"
                  alt="Rail freight operations"
                  loading="lazy"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#071A35]/50 via-transparent to-transparent" />

              {/* Overlay card */}
              <div className="absolute bottom-6 left-6 right-6 lg:bottom-10 lg:left-10 lg:right-auto lg:w-[78%] bg-white p-6 lg:p-8 shadow-[0_30px_60px_-20px_rgba(7,26,53,0.35)]">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 shrink-0 bg-[#FF7A00] text-white flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
                      <rect x="3" y="8" width="18" height="10" rx="1" />
                      <path d="M3 12h18M7 18v2M17 18v2" />
                      <circle cx="8" cy="14" r="1" fill="currentColor" />
                      <circle cx="16" cy="14" r="1" fill="currentColor" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono tracking-[0.3em] text-[#FF7A00]">EST. 1998</div>
                    <div className="text-xl font-display font-semibold text-[#071A35] mt-1 leading-tight">
                      Two and a half decades of rail freight leadership.
                    </div>
                    <div className="text-sm text-slate-600 mt-2">
                      Built on operational discipline, engineering precision, and trust.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stats */}
            <div className="hidden lg:flex absolute -right-6 top-12 flex-col gap-4 w-48">
              <div className="bg-[#071A35] text-white p-5">
                <div className="text-3xl font-display font-semibold">98.4%</div>
                <div className="text-[11px] tracking-[0.24em] uppercase text-white/60 mt-1">On-time delivery</div>
              </div>
              <div className="bg-white border border-slate-200 p-5 shadow-[0_20px_40px_-20px_rgba(7,26,53,0.3)]">
                <div className="text-3xl font-display font-semibold text-[#071A35]">12.4M</div>
                <div className="text-[11px] tracking-[0.24em] uppercase text-slate-500 mt-1">Tonnes / annum</div>
              </div>
            </div>
          </div>

          {/* Content side */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-[#FF7A00]" />
              <span className="text-[11px] font-semibold tracking-[0.32em] text-[#FF7A00] uppercase">
                04 · About National Freight
              </span>
            </div>
            <h2 className="clamp-h2 font-display font-semibold text-[#071A35] mb-8">
              Engineered for the <span className="italic text-[#114B9B]">serious scale</span> of industrial India.
            </h2>
            <div className="space-y-5 text-[#071A35]/75 text-lg leading-relaxed">
              <p>
                National Freight Services is a premier rail freight and logistics corporation operating across the full breadth of India's industrial backbone. We move containerized cargo, bulk commodities, and heavy industrial consignments with the precision of a dedicated rail operator and the agility of a nationwide logistics partner.
              </p>
              <p>
                Our network is engineered around India's most critical freight corridors — connecting manufacturing belts, mining hubs, ports, and consumption centers with reliable, scheduled rail freight movement backed by 24/7 command-center visibility.
              </p>
              <p>
                For industrial houses, manufacturing leaders, mining corporations, and supply chain enterprises, National Freight Services is the partner of record when freight must move on schedule, on scale, and on trust.
              </p>
            </div>

            {/* Signature */}
            <div className="mt-10 flex items-center gap-6 pb-10 border-b border-slate-200">
              <div className="w-16 h-16 rounded-full bg-[#F5F7FA] flex items-center justify-center text-[#071A35] font-display font-semibold text-xl">
                RS
              </div>
              <div>
                <div className="font-semibold text-[#071A35]">Rajesh Sharma</div>
                <div className="text-sm text-slate-500">Managing Director · National Freight Services</div>
              </div>
            </div>
          </div>
        </div>

        {/* Three pillars */}
        <div className="mt-20 grid md:grid-cols-3 gap-px bg-slate-200 border border-slate-200">
          {pillars.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
              className="group bg-white p-10 hover:bg-[#071A35] hover:text-white transition-colors duration-700"
            >
              <div className="flex items-start justify-between mb-8">
                <div className="text-[11px] font-mono tracking-[0.3em] text-[#FF7A00]">PILLAR / {p.num}</div>
                <svg className="w-5 h-5 text-[#071A35] group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M7 17L17 7M17 7H8M17 7v9" />
                </svg>
              </div>
              <h3 className="text-2xl font-display font-semibold mb-4 leading-tight">{p.title}</h3>
              <p className="text-[#071A35]/70 group-hover:text-white/70 leading-relaxed mb-6 transition-colors">{p.desc}</p>
              <ul className="space-y-3 pt-6 border-t border-slate-200 group-hover:border-white/20 transition-colors">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-sm">
                    <span className="w-1 h-1 bg-[#FF7A00]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
