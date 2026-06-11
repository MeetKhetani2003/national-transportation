const columns = [
  {
    title: "Services",
    items: [
      "Rail Freight Transportation",
      "Bulk Cargo Movement",
      "Container Logistics",
      "Industrial Freight Solutions",
      "Intermodal Transportation",
      "Cargo Handling & Distribution",
    ],
  },
  {
    title: "Coverage Network",
    items: [
      "Delhi · Northern Hub",
      "Mumbai · Western Corridor",
      "Kolkata · Eastern Gateway",
      "Chennai · Southern Port",
      "Ahmedabad · Industrial Belt",
      "Hyderabad · Central Hub",
      "Pune · Manufacturing Zone",
      "Bengaluru · Tech Corridor",
    ],
  },
  {
    title: "Quick Links",
    items: [
      "About National Freight",
      "Freight Solutions",
      "Movement Process",
      "Enterprise Clients",
      "Operational Network",
      "Contact Command Centre",
      "Careers",
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#071A35] text-white pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-[0.04] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-white/15" />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Top section */}
        <div className="grid lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-11 h-11 bg-white flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#071A35]" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="4" y="8" width="16" height="9" rx="1" />
                  <path d="M4 11h16M8 17l-2 3M16 17l2 3" />
                  <circle cx="9" cy="14" r="1" fill="currentColor" />
                  <circle cx="15" cy="14" r="1" fill="currentColor" />
                </svg>
              </div>
              <div className="leading-tight">
                <div className="text-[10px] tracking-[0.32em] font-medium text-white/60">NATIONAL</div>
                <div className="text-[13px] font-semibold tracking-[0.18em]">FREIGHT SERVICES</div>
              </div>
            </div>

            <p className="text-white/60 leading-relaxed mb-8 max-w-md">
              A premier rail freight and logistics corporation operating across India's industrial backbone — moving cargo with precision, reliability, and nationwide scale.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 mt-1 text-[#FF7A00]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                <div>
                  <div className="text-lg font-semibold">1800 123 7344</div>
                  <div className="text-xs text-white/50 tracking-[0.2em] uppercase">24/7 National Freight Line</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 mt-1 text-[#FF7A00]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <path d="M22 6l-10 7L2 6" />
                </svg>
                <div>
                  <div className="font-semibold">freight@nationalfreightservices.in</div>
                  <div className="text-xs text-white/50 tracking-[0.2em] uppercase">Enterprise Operations</div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3">
              {[
                { label: "LI", labelText: "LinkedIn" },
                { label: "X", labelText: "Twitter" },
                { label: "FB", labelText: "Facebook" },
                { label: "YT", labelText: "YouTube" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.labelText}
                  className="w-10 h-10 border border-white/15 flex items-center justify-center text-[11px] font-semibold tracking-wider text-white/70 hover:bg-[#FF7A00] hover:border-[#FF7A00] hover:text-white transition-all duration-500"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <div className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#FF7A00] mb-6">
                {col.title}
              </div>
              <ul className="space-y-3.5">
                {col.items.map((it) => (
                  <li key={it}>
                    <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">
                      {it}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div className="lg:col-span-2">
            <div className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#FF7A00] mb-6">
              Headquarters
            </div>
            <div className="text-sm text-white/70 leading-relaxed mb-6">
              Jai Singh Road,<br />
              Connaught Place,<br />
              New Delhi 110001<br />
              India
            </div>
            <div className="text-[11px] font-mono tracking-[0.2em] text-white/40 mb-2">CIN · U63010DL1998PTC</div>
            <div className="text-[11px] font-mono tracking-[0.2em] text-white/40">GST · 07AAACN1234N1Z5</div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-white/50">
          <div>© {new Date().getFullYear()} National Freight Services Pvt. Ltd. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Operational Disclaimer</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
          <div className="font-mono tracking-[0.2em]">NFS · 2026 · V4.2</div>
        </div>
      </div>
    </footer>
  );
}
