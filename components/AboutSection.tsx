"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 2400, suffix: "+", label: "Clients" },
  { value: 14, suffix: "", label: "Years Experience" },
  { value: 98, suffix: "%", label: "Satisfaction Rate" },
];

export default function AboutSection() {
  const imgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (imgRef.current) {
      gsap.fromTo(
        imgRef.current,
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imgRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { x: 60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Stat counters
    statsRef.current.forEach((el, i) => {
      if (!el) return;
      const target = stats[i].value;
      const obj = { val: 0 };
      const numEl = el.querySelector(".stat-num");
      if (!numEl) return;

      gsap.to(obj, {
        val: target,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        onUpdate: () => {
          numEl.textContent = Math.round(obj.val).toLocaleString();
        },
      });
    });
  }, []);

  return (
    <section
      id="about"
      className="relative section-pad overflow-hidden"
      style={{ background: "var(--off-white)" }}
    >
      <div className="max-w-[1400px] mx-auto px-8 md:px-12">
        <div className="grid md:grid-cols-[45%_55%] gap-16 md:gap-20 items-center">

          {/* Left — Image */}
          <div ref={imgRef} className="relative">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=1000&fit=crop&auto=format"
                alt="Dr. Elara Voss"
                fill
                className="object-cover editorial-img"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
              {/* Rose gold overlay */}
              <div
                className="absolute inset-0 mix-blend-multiply opacity-10"
                style={{ background: "var(--rose-gold)" }}
              />
            </div>

            {/* Name label */}
            <div
              className="absolute bottom-0 left-0 p-6"
              style={{
                background: "linear-gradient(to top, rgba(28,28,30,0.8), transparent)",
              }}
            >
              <div className="divider-rose w-10 mb-3" />
              <p
                className="font-playfair italic text-[20px]"
                style={{ color: "var(--off-white)" }}
              >
                Dr. Elara Voss
              </p>
            </div>
          </div>

          {/* Right — Content */}
          <div ref={contentRef}>
            <span className="label-rose block mb-5">Our Philosophy</span>

            <h2
              className="font-playfair font-normal text-[clamp(32px,4vw,56px)] leading-tight mb-8"
              style={{ color: "var(--charcoal)" }}
            >
              Medicine meets
              <br />
              mastery.
            </h2>

            <p
              className="font-inter font-light text-[15px] leading-[1.9] mb-12 max-w-[480px]"
              style={{ color: "rgba(28,28,30,0.7)" }}
            >
              At Lumière, we believe aesthetics is an art form grounded in science.
              Founded by Dr. Elara Voss — a Cambridge-trained cosmetic physician
              with 14 years of practice — our Mayfair clinic exists for those who
              seek refinement, not transformation.
            </p>

            {/* Stats */}
            <div className="divider-rose mb-10" />

            <div className="grid grid-cols-3 gap-8">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  ref={(el) => { if (el) statsRef.current[i] = el; }}
                >
                  <div className="stat-number">
                    <span className="stat-num">0</span>
                    {stat.suffix}
                  </div>
                  <p
                    className="font-inter font-light text-[12px] tracking-wider uppercase mt-1"
                    style={{ color: "rgba(28,28,30,0.5)" }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
