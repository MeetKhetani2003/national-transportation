import { motion } from "framer-motion";
import OptimizedImage from "./OptimizedImage";

export default function CTA() {
  return (
    <section id="contact" className="relative bg-[#071A35] text-white overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <motion.div
          initial={{ scale: 1.15 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 12, ease: "linear" }}
          className="absolute inset-0"
        >
          <OptimizedImage
            src="https://images.unsplash.com/photo-1577415124269-fc1140815d2f?auto=format&fit=crop&w=1200&q=80"
            alt="Freight train at sunset"
            loading="lazy"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#071A35] via-[#071A35]/85 to-[#071A35]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071A35] via-transparent to-[#071A35]/60" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-[0.08] pointer-events-none" />
      <div className="absolute inset-0 noise" />

      {/* Top/bottom lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-white/15" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/15" />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12 py-28 lg:py-40">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-12 bg-[#FF7A00]" />
                <span className="text-[11px] font-semibold tracking-[0.32em] text-[#FF7A00] uppercase">
                  08 · Ready To Partner
                </span>
              </div>

              <h2 className="clamp-hero font-display font-semibold text-white mb-8">
                Ready To Move Freight <span className="text-gradient-orange italic">Smarter?</span>
              </h2>

              <p className="text-xl text-white/75 max-w-2xl leading-relaxed font-light">
                Partner with National Freight Services for dependable rail transportation and nationwide logistics solutions — engineered for industrial India, delivered on schedule.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="mt-12 flex flex-wrap items-center gap-4"
            >
              <a
                href="mailto:freight@nationalfreightservices.in"
                className="btn-premium group relative inline-flex items-center gap-3 bg-[#FF7A00] hover:bg-[#ff8a22] text-white text-[12px] font-semibold tracking-[0.26em] uppercase px-8 py-5 transition-all duration-500 hover:shadow-[0_20px_40px_-10px_rgba(255,122,0,0.55)]"
              >
                Get Freight Quote
                <svg className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </a>
              <a
                href="tel:18001237344"
                className="btn-premium group inline-flex items-center gap-3 border border-white/30 hover:border-white hover:bg-white/5 text-white text-[12px] font-semibold tracking-[0.26em] uppercase px-8 py-5 transition-all duration-500"
              >
                Contact Team
              </a>
            </motion.div>
          </div>

          {/* Contact card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="lg:col-span-4"
          >
            <div className="glass-panel-dark p-8 lg:p-10">
              <div className="text-[10px] font-mono tracking-[0.3em] text-[#FF7A00] mb-4">NATIONAL FREIGHT LINE</div>
              <div className="text-3xl font-display font-semibold mb-1">1800 123 7344</div>
              <div className="text-sm text-white/60 mb-8">24/7 Operations Command Centre</div>

              <div className="space-y-5 pt-6 border-t border-white/15">
                <div>
                  <div className="text-[10px] tracking-[0.24em] uppercase text-white/50 mb-1">Corporate Office</div>
                  <div className="text-white/90">Jai Singh Road, Connaught Place<br />New Delhi 110001 · India</div>
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.24em] uppercase text-white/50 mb-1">Operations Email</div>
                  <div className="text-white/90">freight@nationalfreightservices.in</div>
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.24em] uppercase text-white/50 mb-1">Response Time</div>
                  <div className="text-white/90">Enterprise quotations within 4 business hours</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
