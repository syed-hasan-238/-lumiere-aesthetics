"use client";

export default function MarqueeStrip() {
  const items = [
    "Vogue UK",
    "Harper's Bazaar",
    "Tatler",
    "The Sunday Times",
    "Tatler Beauty Awards",
    "Evening Standard",
    "Grazia",
    "British Vogue",
    "The Times",
    "Condé Nast",
  ];

  const repeated = [...items, ...items, ...items];

  return (
    <section
      className="relative py-5 overflow-hidden"
      style={{
        background: "var(--charcoal)",
        boxShadow: "0 0 60px rgba(201,149,108,0.06) inset",
      }}
    >
      {/* Subtle glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(201,149,108,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Top fine line */}
      <div className="divider-rose absolute top-0 left-0 right-0" />
      <div className="divider-rose absolute bottom-0 left-0 right-0" />

      <div className="marquee-wrapper">
        <div className="marquee-content">
          {repeated.map((item, i) => (
            <span key={i} className="flex items-center">
              <span
                className="font-inter font-light text-[13px] tracking-[0.25em] uppercase whitespace-nowrap px-8"
                style={{ color: "var(--rose-gold)" }}
              >
                {item}
              </span>
              <span
                className="text-[6px]"
                style={{ color: "rgba(201,149,108,0.5)" }}
              >
                ●
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
