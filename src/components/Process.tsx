import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    num: "01",
    title: "Booking Request",
    desc: "Initiate your freight movement through our enterprise portal, dedicated account manager, or 24/7 operations hotline.",
    points: ["Digital booking platform", "Dedicated POC", "Instant rate indication"],
  },
  {
    num: "02",
    title: "Cargo Planning",
    desc: "Our logistics engineers design the optimal rail routing, rake configuration, and loading schedule for your consignment.",
    points: ["Route optimization", "Rake planning", "Documentation & compliance"],
  },
  {
    num: "03",
    title: "Rail Dispatch",
    desc: "Cargo is loaded, inspected, sealed, and dispatched on the scheduled rail corridor with full chain-of-custody visibility.",
    points: ["Terminal loading", "Inspection & sealing", "Dispatch confirmation"],
  },
  {
    num: "04",
    title: "Transit Monitoring",
    desc: "24/7 command-center visibility — GPS-tracked movement, milestone alerts, and live ETA updates across every kilometre.",
    points: ["Live GPS tracking", "Milestone alerts", "Command centre dashboard"],
  },
  {
    num: "05",
    title: "Final Delivery",
    desc: "Unloading, inspection, documentation, and last-mile distribution — delivering consignments on schedule, every schedule.",
    points: ["Terminal unloading", "Proof of delivery", "Last-mile distribution"],
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section id="process" ref={ref} className="relative bg-white py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-200" />
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-16 lg:mb-24">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-[#FF7A00]" />
              <span className="text-[11px] font-semibold tracking-[0.32em] text-[#FF7A00] uppercase">
                06 · Freight Movement Process
              </span>
            </div>
            <h2 className="clamp-h2 font-display font-semibold text-[#071A35]">
              A disciplined process for <span className="italic text-[#114B9B]">every consignment</span>.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[#071A35]/70 text-lg leading-relaxed">
              Every shipment moves through a standardized, five-stage operational framework — designed for visibility, accountability, and on-schedule performance.
            </p>
          </div>
        </div>

        {/* Desktop horizontal timeline */}
        <div className="hidden lg:block relative">
          {/* Progress line */}
          <div className="absolute left-0 right-0 top-[88px] h-px bg-slate-200">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              style={{ transformOrigin: "left" }}
              transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#071A35] via-[#114B9B] to-[#FF7A00]"
            />
          </div>

          <div className="grid grid-cols-5 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
                className="relative"
              >
                {/* Node */}
                <div className="flex justify-center mb-8">
                  <div className="relative">
                    <span className="absolute inset-0 rounded-full bg-[#FF7A00]/30 pulse-ring" />
                    <div className="relative w-8 h-8 bg-white border-2 border-[#071A35] flex items-center justify-center">
                      <span className="w-2.5 h-2.5 bg-[#FF7A00]" />
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-[10px] font-mono tracking-[0.3em] text-[#FF7A00] mb-3">STEP / {s.num}</div>
                  <h3 className="text-xl font-display font-semibold text-[#071A35] mb-3 leading-tight">{s.title}</h3>
                  <p className="text-sm text-[#071A35]/70 leading-relaxed mb-5">{s.desc}</p>
                </div>

                <div className="bg-[#F5F7FA] p-5">
                  <ul className="space-y-2.5">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm text-[#071A35]/80">
                        <span className="w-1 h-1 bg-[#FF7A00] mt-2 shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="lg:hidden relative pl-10">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-slate-200">
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              style={{ transformOrigin: "top" }}
              transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#071A35] via-[#114B9B] to-[#FF7A00]"
            />
          </div>
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className="relative pb-10"
            >
              <div className="absolute -left-[30px] top-0 w-6 h-6 bg-white border-2 border-[#071A35] flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-[#FF7A00]" />
              </div>
              <div className="text-[10px] font-mono tracking-[0.3em] text-[#FF7A00] mb-2">STEP / {s.num}</div>
              <h3 className="text-xl font-display font-semibold text-[#071A35] mb-2">{s.title}</h3>
              <p className="text-[#071A35]/70 mb-4">{s.desc}</p>
              <ul className="space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-[#071A35]/80">
                    <span className="w-1 h-1 bg-[#FF7A00] mt-2 shrink-0" />
                    <span>{p}</span>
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
