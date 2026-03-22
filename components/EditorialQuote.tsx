"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function EditorialQuote() {
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!quoteRef.current) return;
    const words = quoteRef.current.querySelectorAll(".q-word");

    gsap.fromTo(
      words,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: quoteRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  const quoteText = "Beauty is not a correction. It is a revelation.";
  const words = quoteText.split(" ").map((word, i) => (
    <span key={i} className="q-word inline-block mr-[0.3em] opacity-0">
      {word}
    </span>
  ));

  return (
    <section
      className="relative section-pad marble-texture overflow-hidden"
      style={{ background: "var(--charcoal)" }}
    >
      {/* Ambient glow top-right */}
      <div className="ambient-glow-tr" />

      <div className="max-w-[900px] mx-auto px-8 md:px-12 text-center">
        <div
          ref={quoteRef}
          className="font-playfair italic font-normal leading-tight mb-8"
          style={{
            fontSize: "clamp(28px, 4.5vw, 52px)",
            color: "var(--off-white)",
          }}
        >
          {words}
        </div>

        <div className="divider-rose w-16 mx-auto mb-6" />

        <p
          className="font-inter font-light text-[12px] tracking-[0.2em] uppercase"
          style={{ color: "var(--rose-gold)" }}
        >
          — Dr. Elara Voss, Founder
        </p>
      </div>
    </section>
  );
}
