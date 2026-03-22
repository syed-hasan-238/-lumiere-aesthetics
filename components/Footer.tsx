"use client";

export default function Footer() {
  const navLinks = [
    { label: "Treatments", href: "#treatments" },
    { label: "About", href: "#about" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
    { label: "Book Now", href: "#contact" },
  ];

  const legalLinks = [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ];

  const scroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative overflow-hidden pt-20 pb-8"
      style={{ background: "var(--charcoal)" }}
    >
      {/* Rose gold top border */}
      <div className="divider-rose absolute top-0 left-0 right-0" />

      {/* Massive watermark */}
      <span
        className="absolute bottom-0 left-1/2 -translate-x-1/2 font-playfair font-bold leading-none pointer-events-none select-none whitespace-nowrap"
        style={{
          fontSize: "clamp(80px, 18vw, 220px)",
          color: "var(--rose-gold)",
          opacity: 0.05,
        }}
      >
        Lumière
      </span>

      <div className="max-w-[1400px] mx-auto px-8 md:px-12 relative z-10">
        {/* Top 3-col grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16">

          {/* Brand */}
          <div className="flex flex-col gap-5">
            <span
              className="font-playfair italic text-[26px]"
              style={{ color: "var(--off-white)" }}
            >
              Lumière
            </span>
            <p
              className="font-inter font-light text-[13px] leading-[1.9] max-w-[240px]"
              style={{ color: "rgba(245,240,235,0.45)" }}
            >
              Refined. Radiant. You.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="label-rose hover:opacity-60 transition-opacity inline-flex items-center gap-2"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="5"/>
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
              </svg>
              @lumiereästhetics
            </a>
          </div>

          {/* Nav Links */}
          <div className="flex flex-col gap-4">
            <p
              className="font-inter font-light text-[10px] tracking-[0.25em] uppercase mb-2"
              style={{ color: "rgba(245,240,235,0.3)" }}
            >
              Navigation
            </p>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scroll(link.href); }}
                className="font-inter font-light text-[13px] hover:opacity-100 transition-opacity"
                style={{ color: "rgba(245,240,235,0.5)" }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-4">
            <p
              className="font-inter font-light text-[10px] tracking-[0.25em] uppercase mb-2"
              style={{ color: "rgba(245,240,235,0.3)" }}
            >
              Legal
            </p>
            {legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-inter font-light text-[13px] hover:opacity-100 transition-opacity"
                style={{ color: "rgba(245,240,235,0.5)" }}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-4 pt-4" style={{ borderTop: "1px solid rgba(201,149,108,0.1)" }}>
              <p
                className="font-inter font-light text-[11px] leading-relaxed"
                style={{ color: "rgba(245,240,235,0.25)" }}
              >
                Lumière Aesthetics is a cosmetic clinic. Treatments are non-surgical aesthetic procedures. Results may vary.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(245,240,235,0.06)" }}
        >
          <p
            className="font-inter font-light text-[11px] text-center md:text-left"
            style={{ color: "rgba(245,240,235,0.25)" }}
          >
            © 2025 Lumière Aesthetics Ltd. All rights reserved. · Mayfair, London
          </p>
          <p
            className="font-inter font-light text-[11px]"
            style={{ color: "rgba(245,240,235,0.15)" }}
          >
            14 Mount Street, Mayfair, London W1K 3NX
          </p>
        </div>
      </div>
    </footer>
  );
}
