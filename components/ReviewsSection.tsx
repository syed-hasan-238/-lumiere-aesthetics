"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    text: "I came in sceptical and left speechless. Dr. Voss has an eye for subtlety that I've never experienced anywhere else.",
    name: "Amelia R.",
    treatment: "Hydra Luminance Facial",
  },
  {
    text: "The clinic itself feels like a sanctuary. Everything about the experience is considered, calm, and completely bespoke.",
    name: "Sophie T.",
    treatment: "Bespoke Anti-Ageing",
  },
  {
    text: "Results that look like you — just on your best day, always. Worth every penny.",
    name: "Natasha K.",
    treatment: "Sculpt & Contour",
  },
];

export default function ReviewsSection() {
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          delay: i * 0.15,
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, []);

  return (
    <section
      id="reviews"
      className="section-pad relative overflow-hidden"
      style={{ background: "var(--off-white)" }}
    >
      {/* Background watermark */}
      <span className="watermark-text top-8 left-1/2 -translate-x-1/2">
        Reviews
      </span>

      <div className="max-w-[1400px] mx-auto px-8 md:px-12">
        {/* Header */}
        <div className="mb-16">
          <span className="label-rose block mb-4">Client Stories</span>
          <h2
            className="font-playfair font-normal text-[clamp(32px,4vw,56px)] leading-tight"
            style={{ color: "var(--charcoal)" }}
          >
            Quietly transformative.
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="glass-card p-9 flex flex-col gap-6"
              style={{
                background: "rgba(28,28,30,0.04)",
                border: "1px solid rgba(201,149,108,0.15)",
              }}
            >
              {/* Stars */}
              <div className="stars">★★★★★</div>

              {/* Quote */}
              <p
                className="font-inter font-light italic text-[15px] leading-[1.9] flex-1"
                style={{ color: "rgba(28,28,30,0.75)" }}
              >
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Attribution */}
              <div>
                <div className="divider-rose mb-4" />
                <p
                  className="font-inter font-medium text-[13px] mb-1"
                  style={{ color: "var(--charcoal)" }}
                >
                  {review.name}
                </p>
                <p className="label-rose">{review.treatment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
