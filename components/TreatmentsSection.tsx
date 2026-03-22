"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const treatments = [
  {
    name: "Hydra Luminance Facial",
    desc: "Deep hydration with light therapy",
    duration: "60 min",
    price: "From £180",
    img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop&auto=format",
  },
  {
    name: "Precision Lip Architecture",
    desc: "Subtle definition, natural finish",
    duration: "45 min",
    price: "From £320",
    img: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&h=400&fit=crop&auto=format",
  },
  {
    name: "Dermal Renewal Peel",
    desc: "Resurface. Refine. Reveal.",
    duration: "30 min",
    price: "From £150",
    img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&h=400&fit=crop&auto=format",
  },
  {
    name: "Sculpt & Contour",
    desc: "Non-surgical facial contouring",
    duration: "75 min",
    price: "From £420",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop&auto=format",
  },
  {
    name: "Bespoke Anti-Ageing",
    desc: "Tailored to your biology",
    duration: "90 min",
    price: "From £550",
    img: "https://images.unsplash.com/photo-1591343395082-e120087004b4?w=600&h=400&fit=crop&auto=format",
  },
  {
    name: "LED Skin Therapy",
    desc: "Clinical light for cellular renewal",
    duration: "45 min",
    price: "From £120",
    img: "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=600&h=400&fit=crop&auto=format",
  },
];

export default function TreatmentsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const cards = cardsRef.current;

    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { clipPath: "inset(0 0 100% 0)", y: 30, opacity: 0 },
        {
          clipPath: "inset(0 0 0% 0)",
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          delay: (i % 3) * 0.1,
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, []);

  return (
    <section
      id="treatments"
      ref={sectionRef}
      className="relative section-pad overflow-hidden"
      style={{ background: "var(--off-white)" }}
    >
      {/* Background watermark */}
      <span className="watermark-text top-8 left-1/2 -translate-x-1/2">
        Treatments
      </span>

      <div className="max-w-[1400px] mx-auto px-8 md:px-12">
        {/* Header */}
        <div className="mb-16">
          <span className="label-rose block mb-4">Our Specialities</span>
          <h2
            className="font-playfair font-normal text-[clamp(36px,5vw,64px)] leading-tight"
            style={{ color: "var(--charcoal)" }}
          >
            Crafted for your skin,
            <br />
            not a template.
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px">
          {treatments.map((t, i) => (
            <div
              key={t.name}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="treatment-card group relative"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={t.img}
                  alt={t.name}
                  fill
                  className="object-cover editorial-img transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {/* Rose gold overlay */}
                <div
                  className="absolute inset-0 mix-blend-multiply opacity-15 transition-opacity duration-300 group-hover:opacity-25"
                  style={{ background: "var(--rose-gold)" }}
                />
                {/* Grain on hover */}
                <div className="card-img-overlay" />
              </div>

              {/* Content */}
              <div className="p-7">
                <h3
                  className="font-playfair font-normal text-[22px] mb-2"
                  style={{ color: "var(--charcoal)" }}
                >
                  {t.name}
                </h3>
                <p
                  className="font-inter font-light text-sm mb-6 leading-relaxed"
                  style={{ color: "rgba(28,28,30,0.6)" }}
                >
                  {t.desc}
                </p>

                <div className="divider-rose mb-4" />

                <div className="flex items-center justify-between">
                  <span className="label-rose">{t.duration}</span>
                  <span className="label-rose">{t.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
